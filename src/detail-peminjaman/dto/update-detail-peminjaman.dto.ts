import { PartialType } from '@nestjs/swagger';
import { CreateDetailPeminjamanDto } from './create-detail-peminjaman.dto.js';

export class UpdateDetailPeminjamanDto extends PartialType(
  CreateDetailPeminjamanDto,
) {}
