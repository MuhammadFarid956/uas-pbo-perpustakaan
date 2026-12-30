import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mahasiswa } from './entities/mahasiswa.entity.js';
import { MahasiswaController } from './mahasiswa.controller.js';
import { MahasiswaService } from './mahasiswa.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Mahasiswa])],
  controllers: [MahasiswaController],
  providers: [MahasiswaService],
  exports: [TypeOrmModule],
})
export class MahasiswaModule {}
