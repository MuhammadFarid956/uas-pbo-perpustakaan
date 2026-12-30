import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto.js';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto.js';
import { Mahasiswa } from './entities/mahasiswa.entity.js';

@Injectable()
export class MahasiswaService {
  constructor(
    @InjectRepository(Mahasiswa)
    private readonly mahasiswaRepository: Repository<Mahasiswa>,
  ) {}

  // TODO (Anggota 1): Validasi duplikat NIM & cek kode_prodi ada di tabel program_studi
  create(_createDto: CreateMahasiswaDto) {
    return { message: 'TODO: implementasi create mahasiswa' };
  }

  async findAll(): Promise<Mahasiswa[]> {
    return await this.mahasiswaRepository.find({
      relations: { programStudi: true },
    });
  }

  findOne(_nim: string) {
    return { message: 'TODO: implementasi findOne mahasiswa + relasi programStudi' };
  }

  // TODO (Anggota 1): Validasi kode_prodi jika ikut diubah
  update(_nim: string, _updateDto: UpdateMahasiswaDto) {
    return { message: 'TODO: implementasi update mahasiswa' };
  }

  // TODO (Anggota 1): Tolak hapus jika mahasiswa masih memiliki transaksi peminjaman aktif
  remove(_nim: string) {
    return { message: 'TODO: implementasi soft delete mahasiswa' };
  }
}
