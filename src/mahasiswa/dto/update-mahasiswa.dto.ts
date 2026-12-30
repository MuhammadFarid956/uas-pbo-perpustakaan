import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateMahasiswaDto } from './create-mahasiswa.dto.js';

export class UpdateMahasiswaDto extends PartialType(
  OmitType(CreateMahasiswaDto, ['nim'] as const),
) {}
