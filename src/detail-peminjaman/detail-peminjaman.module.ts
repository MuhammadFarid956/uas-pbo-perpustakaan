import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetailPeminjamanController } from './detail-peminjaman.controller.js';
import { DetailPeminjamanService } from './detail-peminjaman.service.js';
import { DetailPeminjaman } from './entities/detail-peminjaman.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([DetailPeminjaman])],
  controllers: [DetailPeminjamanController],
  providers: [DetailPeminjamanService],
  exports: [TypeOrmModule],
})
export class DetailPeminjamanModule {}
