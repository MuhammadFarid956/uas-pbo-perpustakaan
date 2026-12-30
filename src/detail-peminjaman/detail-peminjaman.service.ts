import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDetailPeminjamanDto } from './dto/create-detail-peminjaman.dto.js';
import { UpdateDetailPeminjamanDto } from './dto/update-detail-peminjaman.dto.js';
import { DetailPeminjaman } from './entities/detail-peminjaman.entity.js';

@Injectable()
export class DetailPeminjamanService {
  constructor(
    @InjectRepository(DetailPeminjaman)
    private readonly detailRepository: Repository<DetailPeminjaman>,
  ) {}

  // TODO (Anggota 3): Umumnya detail dibuat melalui transaksi di PeminjamanService
  create(_createDto: CreateDetailPeminjamanDto) {
    return { message: 'TODO: implementasi create detail_peminjaman' };
  }

  async findAll(): Promise<DetailPeminjaman[]> {
    return await this.detailRepository.find({
      relations: { peminjaman: true, buku: true },
    });
  }

  findOne(_id_detail: number) {
    return { message: 'TODO: implementasi findOne detail_peminjaman' };
  }

  update(_id_detail: number, _updateDto: UpdateDetailPeminjamanDto) {
    return { message: 'TODO: implementasi update detail_peminjaman' };
  }

  remove(_id_detail: number) {
    return { message: 'TODO: implementasi soft delete detail_peminjaman' };
  }
}
