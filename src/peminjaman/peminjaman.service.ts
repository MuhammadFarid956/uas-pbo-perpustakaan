import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Buku } from '../buku/entities/buku.entity.js';
import { DendaRegulerCalculator } from '../common/strategies/denda-reguler.calculator.js';
import { DetailPeminjaman } from '../detail-peminjaman/entities/detail-peminjaman.entity.js';
import { Mahasiswa } from '../mahasiswa/entities/mahasiswa.entity.js';
import { CreatePeminjamanDto } from './dto/create-peminjaman.dto.js';
import { KembalikanPeminjamanDto } from './dto/kembalikan-peminjaman.dto.js';
import { UpdatePeminjamanDto } from './dto/update-peminjaman.dto.js';
import { Peminjaman, StatusPeminjaman } from './entities/peminjaman.entity.js';

@Injectable()
export class PeminjamanService {
  private readonly dendaCalculator = new DendaRegulerCalculator(2000);

  constructor(
    @InjectRepository(Peminjaman)
    private readonly peminjamanRepository: Repository<Peminjaman>,
    private readonly dataSource: DataSource,
  ) {}

  async create(
    createDto: CreatePeminjamanDto,
    id_user: number,
  ): Promise<Peminjaman> {
    const kodeBukuSet = new Set(createDto.items.map((item) => item.kode_buku));
    if (kodeBukuSet.size !== createDto.items.length) {
      throw new BadRequestException(
        'Tidak boleh memasukkan kode_buku yang sama lebih dari satu kali dalam satu transaksi',
      );
    }

    if (createDto.tanggal_jatuh_tempo < createDto.tanggal_pinjam) {
      throw new BadRequestException(
        'tanggal_jatuh_tempo tidak boleh lebih awal dari tanggal_pinjam',
      );
    }

    return await this.dataSource.transaction(async (manager) => {
      const mahasiswa = await manager.findOneBy(Mahasiswa, {
        nim: createDto.nim,
      });
      if (!mahasiswa) {
        throw new NotFoundException(
          `Mahasiswa dengan NIM ${createDto.nim} tidak ditemukan`,
        );
      }

      const peminjamanBaru = manager.create(Peminjaman, {
        nim: createDto.nim,
        id_user,
        tanggal_pinjam: createDto.tanggal_pinjam,
        tanggal_jatuh_tempo: createDto.tanggal_jatuh_tempo,
        tanggal_kembali: null,
        status: StatusPeminjaman.DIPINJAM,
        denda: 0,
      });
      const savedPeminjaman = await manager.save(peminjamanBaru);

      for (const item of createDto.items) {
        const buku = await manager.findOneBy(Buku, {
          kode_buku: item.kode_buku,
        });
        if (!buku) {
          throw new NotFoundException(
            `Buku dengan kode ${item.kode_buku} tidak ditemukan`,
          );
        }

        try {
          buku.kurangiStok(item.jumlah);
        } catch (err) {
          throw new BadRequestException(
            err instanceof Error ? err.message : 'Stok buku tidak mencukupi',
          );
        }
        await manager.save(buku);

        const detail = manager.create(DetailPeminjaman, {
          id_peminjaman: savedPeminjaman.id_peminjaman,
          kode_buku: item.kode_buku,
          jumlah: item.jumlah,
        });
        await manager.save(detail);
      }

      return await manager.findOneOrFail(Peminjaman, {
        where: { id_peminjaman: savedPeminjaman.id_peminjaman },
        relations: {
          mahasiswa: true,
          user: true,
          detailPeminjaman: { buku: true },
        },
      });
    });
  }

  async findAll(): Promise<Peminjaman[]> {
    return await this.peminjamanRepository.find({
      relations: {
        mahasiswa: true,
        user: true,
        detailPeminjaman: { buku: true },
      },
    });
  }

  async findOne(id_peminjaman: number): Promise<Peminjaman> {
    const peminjaman = await this.peminjamanRepository.findOne({
      where: { id_peminjaman },
      relations: {
        mahasiswa: true,
        user: true,
        detailPeminjaman: { buku: true },
      },
    });

    if (!peminjaman) {
      throw new NotFoundException(
        `Transaksi peminjaman dengan ID ${id_peminjaman} tidak ditemukan`,
      );
    }

    return peminjaman;
  }

  async kembalikan(
    id_peminjaman: number,
    dto: KembalikanPeminjamanDto,
  ): Promise<Peminjaman> {
    return await this.dataSource.transaction(async (manager) => {
      const peminjaman = await manager.findOne(Peminjaman, {
        where: { id_peminjaman },
        relations: { detailPeminjaman: true },
      });

      if (!peminjaman) {
        throw new NotFoundException(
          `Transaksi peminjaman dengan ID ${id_peminjaman} tidak ditemukan`,
        );
      }

      if (peminjaman.status !== StatusPeminjaman.DIPINJAM) {
        throw new BadRequestException(
          `Transaksi ID ${id_peminjaman} sudah dikembalikan sebelumnya`,
        );
      }

      if (dto.tanggal_kembali < peminjaman.tanggal_pinjam) {
        throw new BadRequestException(
          'tanggal_kembali tidak boleh lebih awal dari tanggal_pinjam',
        );
      }

      // Hitung keterlambatan & denda pakai DendaRegulerCalculator (Rp2.000/hari)
      const hariTerlambat = this.dendaCalculator.hitungHariTerlambat(
        peminjaman.tanggal_jatuh_tempo,
        dto.tanggal_kembali,
      );
      const denda = this.dendaCalculator.hitungDenda(
        peminjaman.tanggal_jatuh_tempo,
        dto.tanggal_kembali,
      );

      peminjaman.tanggal_kembali = dto.tanggal_kembali;
      peminjaman.denda = denda;
      peminjaman.status =
        hariTerlambat > 0
          ? StatusPeminjaman.TERLAMBAT
          : StatusPeminjaman.KEMBALI;
      await manager.save(peminjaman);

      // Kembalikan stok semua buku yang dipinjam
      for (const detail of peminjaman.detailPeminjaman) {
        const buku = await manager.findOneBy(Buku, {
          kode_buku: detail.kode_buku,
        });
        if (buku) {
          buku.tambahStok(detail.jumlah);
          await manager.save(buku);
        }
      }

      return await manager.findOneOrFail(Peminjaman, {
        where: { id_peminjaman },
        relations: {
          mahasiswa: true,
          user: true,
          detailPeminjaman: { buku: true },
        },
      });
    });
  }

  async update(
    id_peminjaman: number,
    updateDto: UpdatePeminjamanDto,
  ): Promise<Peminjaman> {
    const peminjaman = await this.findOne(id_peminjaman);

    if (updateDto.tanggal_jatuh_tempo) {
      const tglPinjam = updateDto.tanggal_pinjam ?? peminjaman.tanggal_pinjam;
      if (updateDto.tanggal_jatuh_tempo < tglPinjam) {
        throw new BadRequestException(
          'tanggal_jatuh_tempo tidak boleh lebih awal dari tanggal_pinjam',
        );
      }
      peminjaman.tanggal_jatuh_tempo = updateDto.tanggal_jatuh_tempo;
    }

    if (updateDto.tanggal_pinjam) {
      peminjaman.tanggal_pinjam = updateDto.tanggal_pinjam;
    }

    return await this.peminjamanRepository.save(peminjaman);
  }

  async remove(id_peminjaman: number): Promise<{ message: string }> {
    await this.findOne(id_peminjaman);
    await this.peminjamanRepository.softDelete({ id_peminjaman });
    return {
      message: `Transaksi peminjaman dengan ID ${id_peminjaman} berhasil dihapus`,
    };
  }
}
