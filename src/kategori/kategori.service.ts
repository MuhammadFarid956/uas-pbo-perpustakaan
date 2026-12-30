import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateKategoriDto } from './dto/create-kategori.dto.js';
import { UpdateKategoriDto } from './dto/update-kategori.dto.js';
import { Kategori } from './entities/kategori.entity.js';

@Injectable()
export class KategoriService {
  constructor(
    @InjectRepository(Kategori)
    private readonly kategoriRepository: Repository<Kategori>,
  ) {}

  // TODO (Anggota 2): Validasi duplikat kode_kategori (withDeleted: true)
  create(_createDto: CreateKategoriDto) {
    return { message: 'TODO: implementasi create kategori' };
  }

  async findAll(): Promise<Kategori[]> {
    return await this.kategoriRepository.find();
  }

  findOne(_kode_kategori: string) {
    return { message: 'TODO: implementasi findOne kategori' };
  }

  update(_kode_kategori: string, _updateDto: UpdateKategoriDto) {
    return { message: 'TODO: implementasi update kategori' };
  }

  // TODO (Anggota 2): Tolak hapus jika kategori masih dirujuk oleh tabel buku
  remove(_kode_kategori: string) {
    return { message: 'TODO: implementasi soft delete kategori' };
  }
}
