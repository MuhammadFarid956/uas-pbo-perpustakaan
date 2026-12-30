import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DetailPeminjaman } from './entities/detail-peminjaman.entity.js';

@Injectable()
export class DetailPeminjamanService {
  constructor(
    @InjectRepository(DetailPeminjaman)
    private readonly detailRepository: Repository<DetailPeminjaman>,
  ) {}

  async findAll(): Promise<DetailPeminjaman[]> {
    return await this.detailRepository.find({
      relations: { peminjaman: true, buku: true },
    });
  }

  async findOne(id_detail: number): Promise<DetailPeminjaman> {
    const detail = await this.detailRepository.findOne({
      where: { id_detail },
      relations: { peminjaman: true, buku: true },
    });

    if (!detail) {
      throw new NotFoundException(
        `Detail peminjaman dengan ID ${id_detail} tidak ditemukan`,
      );
    }

    return detail;
  }
}