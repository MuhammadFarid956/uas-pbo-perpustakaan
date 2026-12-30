import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateBukuDto {
  @ApiProperty({ example: 'BK-001', maxLength: 10 })
  @IsString({ message: 'Kode buku harus berupa teks' })
  @IsNotEmpty({ message: 'Kode buku tidak boleh kosong' })
  @MaxLength(10, { message: 'Kode buku maksimal 10 karakter' })
  kode_buku: string;

  @ApiProperty({ example: 'Clean Code', maxLength: 150 })
  @IsString({ message: 'Judul harus berupa teks' })
  @IsNotEmpty({ message: 'Judul tidak boleh kosong' })
  @MaxLength(150, { message: 'Judul maksimal 150 karakter' })
  judul: string;

  @ApiProperty({ example: 'Robert C. Martin', maxLength: 100 })
  @IsString({ message: 'Penulis harus berupa teks' })
  @IsNotEmpty({ message: 'Penulis tidak boleh kosong' })
  @MaxLength(100, { message: 'Penulis maksimal 100 karakter' })
  penulis: string;

  @ApiProperty({ example: 'Prentice Hall', maxLength: 100 })
  @IsString({ message: 'Penerbit harus berupa teks' })
  @IsNotEmpty({ message: 'Penerbit tidak boleh kosong' })
  @MaxLength(100, { message: 'Penerbit maksimal 100 karakter' })
  penerbit: string;

  @ApiProperty({ example: 2008 })
  @IsInt({ message: 'Tahun terbit harus berupa bilangan bulat' })
  @Min(1900, { message: 'Tahun terbit tidak valid' })
  tahun_terbit: number;

  @ApiProperty({ example: 5 })
  @IsInt({ message: 'Stok harus berupa bilangan bulat' })
  @Min(0, { message: 'Stok tidak boleh negatif' })
  stok: number;

  @ApiProperty({ example: 'K001', maxLength: 5 })
  @IsString({ message: 'Kode kategori harus berupa teks' })
  @IsNotEmpty({ message: 'Kode kategori tidak boleh kosong' })
  @MaxLength(5, { message: 'Kode kategori maksimal 5 karakter' })
  kode_kategori: string;
}
