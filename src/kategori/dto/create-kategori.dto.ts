import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateKategoriDto {
  @ApiProperty({ example: 'K001', maxLength: 5 })
  @IsString({ message: 'Kode kategori harus berupa teks' })
  @IsNotEmpty({ message: 'Kode kategori tidak boleh kosong' })
  @MaxLength(5, { message: 'Kode kategori maksimal 5 karakter' })
  kode_kategori: string;

  @ApiProperty({ example: 'Pemrograman', maxLength: 100 })
  @IsString({ message: 'Nama kategori harus berupa teks' })
  @IsNotEmpty({ message: 'Nama kategori tidak boleh kosong' })
  @MaxLength(100, { message: 'Nama kategori maksimal 100 karakter' })
  nama_kategori: string;
}
