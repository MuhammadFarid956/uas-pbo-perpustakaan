import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Terbuka sementara agar tim dapat membuat akun petugas pertama di database kosong.
  // Opsional: tambahkan @ApiBearerAuth() & @UseGuards(JwtAuthGuard) saat demo final.
  @ApiOperation({ summary: 'Tambah petugas perpustakaan baru' })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Tampilkan seluruh data petugas' })
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Tampilkan satu data petugas berdasarkan id_user' })
  @Get(':id_user')
  findOne(@Param('id_user', ParseIntPipe) id_user: number) {
    return this.usersService.findOne(id_user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Ubah data petugas' })
  @Patch(':id_user')
  update(
    @Param('id_user', ParseIntPipe) id_user: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id_user, updateUserDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Hapus (soft delete) data petugas' })
  @Delete(':id_user')
  remove(@Param('id_user', ParseIntPipe) id_user: number) {
    return this.usersService.remove(id_user);
  }
}
