import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { BukuModule } from './buku/buku.module.js';
import { DetailPeminjamanModule } from './detail-peminjaman/detail-peminjaman.module.js';
import { KategoriModule } from './kategori/kategori.module.js';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module.js';
import { PeminjamanModule } from './peminjaman/peminjaman.module.js';
import { ProgramStudiModule } from './program-studi/program-studi.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: Number(configService.get<string>('DB_PORT', '3306')),
        username: configService.get<string>('DB_USER', 'root'),
        password: configService.get<string>('DB_PASSWORD', ''),
        database: configService.get<string>('DB_NAME', 'db_perpustakaan'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    AuthModule,
    UsersModule,
    ProgramStudiModule,
    MahasiswaModule,
    KategoriModule,
    BukuModule,
    PeminjamanModule,
    DetailPeminjamanModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
