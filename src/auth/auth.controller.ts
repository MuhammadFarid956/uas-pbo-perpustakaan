import { 
  Body, 
  Controller, 
  Get,
  HttpCode,
  HttpStatus, 
  Post,
  UseGuards } from '@nestjs/common';

import { 
  ApiBearerAuth,
  ApiOperation, 
  ApiResponse, 
  ApiTags } from '@nestjs/swagger';

import { CurrentUser, type AuthenticatedUser, } from '../common/decorators/current-user.decorator.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Login petugas untuk mendapatkan JWT access token' })
  @ApiResponse({ status: 200, description: 'Login berhasil, token dikembalikan' })
  @ApiResponse({ status: 401, description: 'Username atau password salah' })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: ' Lihat profil dari token JWT yang aktif'}) 
  @ApiResponse({ status: 200, description: 'Payload user aktif dikembalikan' })
  @ApiResponse({ status: 401, description: 'Token tidak ada atau tidak valid' })
  @Get('profile')
  getProfile(@CurrentUser() user: AuthenticatedUser): AuthenticatedUser {
    return user;
  }

}
