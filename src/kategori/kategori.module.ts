import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Kategori } from './entities/kategori.entity.js';
import { KategoriController } from './kategori.controller.js';
import { KategoriService } from './kategori.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Kategori])],
  controllers: [KategoriController],
  providers: [KategoriService],
  exports: [TypeOrmModule],
})
export class KategoriModule {}
