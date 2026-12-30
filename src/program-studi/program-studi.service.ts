import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProgramStudiDto } from './dto/create-program-studi.dto.js';
import { UpdateProgramStudiDto } from './dto/update-program-studi.dto.js';
import { ProgramStudi } from './entities/program-studi.entity.js';

@Injectable()
export class ProgramStudiService {
  constructor(
    @InjectRepository(ProgramStudi)
    private readonly programStudiRepository: Repository<ProgramStudi>,
  ) {}

  // TODO (Anggota 1): Implementasi validasi duplikat kode_prodi (withDeleted: true)
  create(_createDto: CreateProgramStudiDto) {
    return { message: 'TODO: implementasi create program_studi' };
  }

  async findAll(): Promise<ProgramStudi[]> {
    return await this.programStudiRepository.find();
  }

  findOne(_kode_prodi: string) {
    return { message: 'TODO: implementasi findOne program_studi' };
  }

  update(_kode_prodi: string, _updateDto: UpdateProgramStudiDto) {
    return { message: 'TODO: implementasi update program_studi' };
  }

  // TODO (Anggota 1): Tolak hapus jika kode_prodi masih dipakai di tabel mahasiswa
  remove(_kode_prodi: string) {
    return { message: 'TODO: implementasi soft delete program_studi' };
  }
}
