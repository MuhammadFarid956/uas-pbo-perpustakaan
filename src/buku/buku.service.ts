import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';
import { Buku } from './entities/buku.entity.js';

@Injectable()
export class BukuService {
  constructor(
    @InjectRepository(Buku)
    private readonly bukuRepository: Repository<Buku>,
  ) {}

  // TODO (Anggota 2): Validasi duplikat kode_buku & cek kode_kategori ada di tabel kategori
  create(_createDto: CreateBukuDto) {
    return { message: 'TODO: implementasi create buku' };
  }

  // TODO (Anggota 2): Tambahkan fitur filter/pencarian berdasarkan judul atau kategori
  async findAll(): Promise<Buku[]> {
    return await this.bukuRepository.find({
      relations: { kategori: true },
    });
  }

  findOne(_kode_buku: string) {
    return { message: 'TODO: implementasi findOne buku + relasi kategori' };
  }

  update(_kode_buku: string, _updateDto: UpdateBukuDto) {
    return { message: 'TODO: implementasi update buku' };
  }

  // TODO (Anggota 2): Tolak hapus jika buku sedang tercatat di detail_peminjaman aktif
  remove(_kode_buku: string) {
    return { message: 'TODO: implementasi soft delete buku' };
  }
}
