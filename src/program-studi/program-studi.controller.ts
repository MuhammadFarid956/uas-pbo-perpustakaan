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
import { CreateProgramStudiDto } from './dto/create-program-studi.dto.js';
import { UpdateProgramStudiDto } from './dto/update-program-studi.dto.js';
import { ProgramStudiService } from './program-studi.service.js';

@ApiTags('Program Studi')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('program-studi')
export class ProgramStudiController {
  constructor(private readonly programStudiService: ProgramStudiService) {}

  @Post()
  create(@Body() createDto: CreateProgramStudiDto) {
    return this.programStudiService.create(createDto);
  }

  @Get()
  findAll() {
    return this.programStudiService.findAll();
  }

  @Get(':kode_prodi')
  findOne(@Param('kode_prodi') kode_prodi: string) {
    return this.programStudiService.findOne(kode_prodi);
  }

  @Patch(':kode_prodi')
  update(
    @Param('kode_prodi') kode_prodi: string,
    @Body() updateDto: UpdateProgramStudiDto,
  ) {
    return this.programStudiService.update(kode_prodi, updateDto);
  }

  @Delete(':kode_prodi')
  remove(@Param('kode_prodi') kode_prodi: string) {
    return this.programStudiService.remove(kode_prodi);
  }
}
