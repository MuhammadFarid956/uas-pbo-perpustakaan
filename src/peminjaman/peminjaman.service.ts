import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePeminjamanDto } from './dto/create-peminjaman.dto.js';
import { UpdatePeminjamanDto } from './dto/update-peminjaman.dto.js';
import { Peminjaman } from './entities/peminjaman.entity.js';

@Injectable()
export class PeminjamanService {
  constructor(
    @InjectRepository(Peminjaman)
    private readonly peminjamanRepository: Repository<Peminjaman>,
  ) {}

  // TODO (Anggota 3):
  // - Gunakan id_user dari parameter @CurrentUser() (JWT), bukan dari body
  // - Validasi NIM mahasiswa & seluruh kode_buku dalam transaksi DB (DataSource.transaction)
  // - Panggil buku.kurangiStok(item.jumlah) lalu simpan peminjaman + detail_peminjaman
  create(_createDto: CreatePeminjamanDto, _id_user: number) {
    return { message: 'TODO: implementasi transaksi peminjaman' };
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

  findOne(_id_peminjaman: number) {
    return { message: 'TODO: implementasi findOne peminjaman lengkap' };
  }

  // TODO (Anggota 3): Buat endpoint pengembalian (kembalikan) menggunakan DendaRegulerCalculator
  // dan panggil buku.tambahStok(detail.jumlah)
  update(_id_peminjaman: number, _updateDto: UpdatePeminjamanDto) {
    return { message: 'TODO: implementasi update / pengembalian peminjaman' };
  }

  remove(_id_peminjaman: number) {
    return { message: 'TODO: implementasi soft delete peminjaman' };
  }
}
