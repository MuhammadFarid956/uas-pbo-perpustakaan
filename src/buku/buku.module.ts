import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BukuController } from './buku.controller.js';
import { BukuService } from './buku.service.js';
import { Buku } from './entities/buku.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Buku])],
  controllers: [BukuController],
  providers: [BukuService],
  exports: [TypeOrmModule],
})
export class BukuModule {}
