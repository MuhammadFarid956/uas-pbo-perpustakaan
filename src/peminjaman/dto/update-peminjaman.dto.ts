import { PartialType } from '@nestjs/swagger';
import { CreatePeminjamanDto } from './create-peminjaman.dto.js';

export class UpdatePeminjamanDto extends PartialType(CreatePeminjamanDto) {}
