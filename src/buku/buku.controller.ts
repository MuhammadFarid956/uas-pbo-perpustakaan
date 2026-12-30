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
import { BukuService } from './buku.service.js';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';

@ApiTags('Buku')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('buku')
export class BukuController {
  constructor(private readonly bukuService: BukuService) {}

  @Post()
  create(@Body() createDto: CreateBukuDto) {
    return this.bukuService.create(createDto);
  }

  @Get()
  findAll() {
    return this.bukuService.findAll();
  }

  @Get(':kode_buku')
  findOne(@Param('kode_buku') kode_buku: string) {
    return this.bukuService.findOne(kode_buku);
  }

  @Patch(':kode_buku')
  update(@Param('kode_buku') kode_buku: string, @Body() updateDto: UpdateBukuDto) {
    return this.bukuService.update(kode_buku, updateDto);
  }

  @Delete(':kode_buku')
  remove(@Param('kode_buku') kode_buku: string) {
    return this.bukuService.remove(kode_buku);
  }
}
