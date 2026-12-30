import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateProgramStudiDto } from './create-program-studi.dto.js';

export class UpdateProgramStudiDto extends PartialType(
  OmitType(CreateProgramStudiDto, ['kode_prodi'] as const),
) {}
