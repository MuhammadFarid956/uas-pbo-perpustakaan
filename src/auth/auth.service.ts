import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<{ access_token: string }> {
    const user = await this.usersService.findByUsername(loginDto.username);
    if (!user) {
      throw new UnauthorizedException('Username atau password salah');
    }

    const cocok = await bcrypt.compare(loginDto.password, user.password);
    if (!cocok) {
      throw new UnauthorizedException('Username atau password salah');
    }

    // Payload menggunakan id_user sesuai skema Kelompok 3
    const payload = { sub: user.id_user, nama: user.nama };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
