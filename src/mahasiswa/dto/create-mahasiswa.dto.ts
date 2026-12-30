import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateMahasiswaDto {
  @ApiProperty({ example: '202501001', maxLength: 20 })
  @IsString({ message: 'NIM harus berupa teks' })
  @IsNotEmpty({ message: 'NIM tidak boleh kosong' })
  @MaxLength(20, { message: 'NIM maksimal 20 karakter' })
  nim: string;

  @ApiProperty({ example: 'Budi Santoso', maxLength: 100 })
  @IsString({ message: 'Nama harus berupa teks' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter' })
  nama: string;

  @ApiProperty({ example: 'Jl. Pemuda No. 10, Solo', maxLength: 255 })
  @IsString({ message: 'Alamat harus berupa teks' })
  @IsNotEmpty({ message: 'Alamat tidak boleh kosong' })
  @MaxLength(255, { message: 'Alamat maksimal 255 karakter' })
  alamat: string;

  @ApiProperty({ example: 'P001', maxLength: 5 })
  @IsString({ message: 'Kode prodi harus berupa teks' })
  @IsNotEmpty({ message: 'Kode prodi tidak boleh kosong' })
  @MaxLength(5, { message: 'Kode prodi maksimal 5 karakter' })
  kode_prodi: string;
}
