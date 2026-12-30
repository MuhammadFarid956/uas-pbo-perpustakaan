import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../common/decorators/current-user.decorator.js';
import { CreatePeminjamanDto } from './dto/create-peminjaman.dto.js';
import { KembalikanPeminjamanDto } from './dto/kembalikan-peminjaman.dto.js';
import { UpdatePeminjamanDto } from './dto/update-peminjaman.dto.js';
import { PeminjamanService } from './peminjaman.service.js';

@ApiTags('Peminjaman')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('peminjaman')
export class PeminjamanController {
  constructor(private readonly peminjamanService: PeminjamanService) {}

  @Post()
  create(
    @Body() createDto: CreatePeminjamanDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.peminjamanService.create(createDto, user.id_user);
  }

  @Get()
  findAll() {
    return this.peminjamanService.findAll();
  }

  @Get(':id_peminjaman')
  findOne(@Param('id_peminjaman', ParseIntPipe) id_peminjaman: number) {
    return this.peminjamanService.findOne(id_peminjaman);
  }

  @ApiOperation({
    summary: 'Proses pengembalian buku, tambah stok otomatis, dan hitung denda',
  })
  @Patch(':id_peminjaman/kembalikan')
  kembalikan(
    @Param('id_peminjaman', ParseIntPipe) id_peminjaman: number,
    @Body() dto: KembalikanPeminjamanDto,
  ) {
    return this.peminjamanService.kembalikan(id_peminjaman, dto);
  }

  @Patch(':id_peminjaman')
  update(
    @Param('id_peminjaman', ParseIntPipe) id_peminjaman: number,
    @Body() updateDto: UpdatePeminjamanDto,
  ) {
    return this.peminjamanService.update(id_peminjaman, updateDto);
  }

  @Delete(':id_peminjaman')
  remove(@Param('id_peminjaman', ParseIntPipe) id_peminjaman: number) {
    return this.peminjamanService.remove(id_peminjaman);
  }
}