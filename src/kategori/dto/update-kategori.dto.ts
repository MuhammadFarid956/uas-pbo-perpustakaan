import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateKategoriDto } from './create-kategori.dto.js';

export class UpdateKategoriDto extends PartialType(
  OmitType(CreateKategoriDto, ['kode_kategori'] as const),
) {}
