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
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto.js';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto.js';
import { MahasiswaService } from './mahasiswa.service.js';

@ApiTags('Mahasiswa')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('mahasiswa')
export class MahasiswaController {
  constructor(private readonly mahasiswaService: MahasiswaService) {}

  @Post()
  create(@Body() createDto: CreateMahasiswaDto) {
    return this.mahasiswaService.create(createDto);
  }

  @Get()
  findAll() {
    return this.mahasiswaService.findAll();
  }

  @Get(':nim')
  findOne(@Param('nim') nim: string) {
    return this.mahasiswaService.findOne(nim);
  }

  @Patch(':nim')
  update(@Param('nim') nim: string, @Body() updateDto: UpdateMahasiswaDto) {
    return this.mahasiswaService.update(nim, updateDto);
  }

  @Delete(':nim')
  remove(@Param('nim') nim: string) {
    return this.mahasiswaService.remove(nim);
  }
}
