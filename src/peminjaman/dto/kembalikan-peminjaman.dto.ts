import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class KembalikanPeminjamanDto {
  @ApiProperty({ example: '2027-01-09', description: 'Tanggal buku dikembalikan (YYYY-MM-DD)' })
  @IsDateString({}, { message: 'Format tanggal_kembali harus YYYY-MM-DD' })
  tanggal_kembali: string;
}