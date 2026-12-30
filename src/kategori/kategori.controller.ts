import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateKategoriDto } from './dto/create-kategori.dto.js';
import { UpdateKategoriDto } from './dto/update-kategori.dto.js';
import { KategoriService } from './kategori.service.js';

@ApiTags('Kategori')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('kategori')
export class KategoriController {
  constructor(private readonly kategoriService: KategoriService) {}

  @Post()
  create(@Body() createDto: CreateKategoriDto) {
    return this.kategoriService.create(createDto);
  }

  @Get()
  findAll() {
    return this.kategoriService.findAll();
  }

  @Get(':kode_kategori')
  findOne(@Param('kode_kategori') kode_kategori: string) {
    return this.kategoriService.findOne(kode_kategori);
  }

  @Patch(':kode_kategori')
  update(
    @Param('kode_kategori') kode_kategori: string,
    @Body() updateDto: UpdateKategoriDto,
  ) {
    return this.kategoriService.update(kode_kategori, updateDto);
  }

  @Delete(':kode_kategori')
  remove(@Param('kode_kategori') kode_kategori: string) {
    return this.kategoriService.remove(kode_kategori);
  }
}
