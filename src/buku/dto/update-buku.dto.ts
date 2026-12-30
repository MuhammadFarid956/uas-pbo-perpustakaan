import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateBukuDto } from './create-buku.dto.js';

export class UpdateBukuDto extends PartialType(
  OmitType(CreateBukuDto, ['kode_buku'] as const),
) {}
