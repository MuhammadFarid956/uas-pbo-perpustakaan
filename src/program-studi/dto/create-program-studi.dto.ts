import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateProgramStudiDto {
  @ApiProperty({ example: 'P001', maxLength: 5 })
  @IsString({ message: 'Kode prodi harus berupa teks' })
  @IsNotEmpty({ message: 'Kode prodi tidak boleh kosong' })
  @MaxLength(5, { message: 'Kode prodi maksimal 5 karakter' })
  kode_prodi: string;

  @ApiProperty({ example: 'S1-Sistem Informasi', maxLength: 100 })
  @IsString({ message: 'Nama prodi harus berupa teks' })
  @IsNotEmpty({ message: 'Nama prodi tidak boleh kosong' })
  @MaxLength(100, { message: 'Nama prodi maksimal 100 karakter' })
  nama_prodi: string;
}
