import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Peminjaman } from './entities/peminjaman.entity.js';
import { PeminjamanController } from './peminjaman.controller.js';
import { PeminjamanService } from './peminjaman.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Peminjaman])],
  controllers: [PeminjamanController],
  providers: [PeminjamanService],
  exports: [TypeOrmModule],
})
export class PeminjamanModule {}
