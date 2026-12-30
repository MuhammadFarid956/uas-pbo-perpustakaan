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
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { DetailPeminjamanService } from './detail-peminjaman.service.js';
import { CreateDetailPeminjamanDto } from './dto/create-detail-peminjaman.dto.js';
import { UpdateDetailPeminjamanDto } from './dto/update-detail-peminjaman.dto.js';

@ApiTags('Detail Peminjaman')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('detail-peminjaman')
export class DetailPeminjamanController {
  constructor(
    private readonly detailPeminjamanService: DetailPeminjamanService,
  ) {}

  @Post()
  create(@Body() createDto: CreateDetailPeminjamanDto) {
    return this.detailPeminjamanService.create(createDto);
  }

  @Get()
  findAll() {
    return this.detailPeminjamanService.findAll();
  }

  @Get(':id_detail')
  findOne(@Param('id_detail', ParseIntPipe) id_detail: number) {
    return this.detailPeminjamanService.findOne(id_detail);
  }

  @Patch(':id_detail')
  update(
    @Param('id_detail', ParseIntPipe) id_detail: number,
    @Body() updateDto: UpdateDetailPeminjamanDto,
  ) {
    return this.detailPeminjamanService.update(id_detail, updateDto);
  }

  @Delete(':id_detail')
  remove(@Param('id_detail', ParseIntPipe) id_detail: number) {
    return this.detailPeminjamanService.remove(id_detail);
  }
}
