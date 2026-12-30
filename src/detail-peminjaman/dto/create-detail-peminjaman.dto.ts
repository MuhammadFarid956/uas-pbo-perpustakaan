import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateDetailPeminjamanDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: 'id_peminjaman harus berupa bilangan bulat' })
  id_peminjaman: number;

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
