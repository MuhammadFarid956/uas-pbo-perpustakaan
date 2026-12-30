import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'Username login petugas perpustakaan',
    example: 'admin',
    maxLength: 100,
  })
  @IsString({ message: 'Username harus berupa teks' })
  @IsNotEmpty({ message: 'Username tidak boleh kosong' })
  @MaxLength(100, { message: 'Username maksimal 100 karakter' })
  username: string;

  @ApiProperty({
    description: 'Nama lengkap petugas',
    example: 'Admin Perpustakaan',
    maxLength: 100,
  })
  @IsString({ message: 'Nama harus berupa teks' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter' })
  nama: string;

  @ApiProperty({
    description: 'Password minimal 8 karakter (akan otomatis di-hash bcrypt)',
    example: 'admin123',
    minLength: 8,
  })
  @IsString({ message: 'Password harus berupa teks' })
  @IsNotEmpty({ message: 'Password tidak boleh kosong' })
  @MinLength(8, { message: 'Password minimal 8 karakter' })
  @MaxLength(100, { message: 'Password maksimal 100 karakter' })
  password: string;
}
