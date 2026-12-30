import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class ItemPinjamDto {
  @ApiProperty({ example: 'BK-001', maxLength: 10 })
  @IsString({ message: 'Kode buku harus berupa teks' })
  @IsNotEmpty({ message: 'Kode buku tidak boleh kosong' })
  @MaxLength(10, { message: 'Kode buku maksimal 10 karakter' })
  kode_buku: string;

  @ApiProperty({ example: 1, default: 1 })
  @IsInt({ message: 'Jumlah harus berupa bilangan bulat' })
  @Min(1, { message: 'Jumlah minimal 1 eksemplar' })
  jumlah: number;
}

export class CreatePeminjamanDto {
  @ApiProperty({ example: '202501001', maxLength: 20 })
  @IsString({ message: 'NIM harus berupa teks' })
  @IsNotEmpty({ message: 'NIM tidak boleh kosong' })
  @MaxLength(20, { message: 'NIM maksimal 20 karakter' })
  nim: string;

  @ApiProperty({ example: '2026-12-29' })
  @IsDateString({}, { message: 'Format tanggal_pinjam harus YYYY-MM-DD' })
  tanggal_pinjam: string;

  @ApiProperty({ example: '2027-01-05' })
  @IsDateString({}, { message: 'Format tanggal_jatuh_tempo harus YYYY-MM-DD' })
  tanggal_jatuh_tempo: string;

  @ApiProperty({
    type: [ItemPinjamDto],
    example: [{ kode_buku: 'BK-001', jumlah: 1 }],
  })
  @IsArray({ message: 'items harus berupa array' })
  @ArrayMinSize(1, { message: 'Minimal harus meminjam 1 buku' })
  @ValidateNested({ each: true })
  @Type(() => ItemPinjamDto)
  items: ItemPinjamDto[];
}
