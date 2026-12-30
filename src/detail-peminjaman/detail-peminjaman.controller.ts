import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { DetailPeminjamanService } from './detail-peminjaman.service.js';

@ApiTags('Detail Peminjaman')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('detail-peminjaman')
export class DetailPeminjamanController {
  constructor(
    private readonly detailPeminjamanService: DetailPeminjamanService,
  ) {}

  @ApiOperation({ summary: 'Tampilkan seluruh detail buku yang dipinjam' })
  @Get()
  findAll() {
    return this.detailPeminjamanService.findAll();
  }

  @ApiOperation({ summary: 'Tampilkan satu detail peminjaman berdasarkan ID' })
  @Get(':id_detail')
  findOne(@Param('id_detail', ParseIntPipe) id_detail: number) {
    return this.detailPeminjamanService.findOne(id_detail);
  }
}