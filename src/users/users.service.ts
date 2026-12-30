import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

export interface SafeUser {
  id_user: number;
  username: string;
  nama: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<SafeUser> {
    const existing = await this.userRepository.findOne({
      where: { username: createUserDto.username },
      withDeleted: true,
    });
    if (existing) {
      throw new ConflictException(
        `Username ${createUserDto.username} sudah terdaftar`,
      );
    }

    const userBaru = this.userRepository.create(createUserDto);
    const saved = await this.userRepository.save(userBaru);
    return this.sanitizeUser(saved);
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async findOne(id_user: number): Promise<User> {
    const user = await this.userRepository.findOneBy({ id_user });
    if (!user) {
      throw new NotFoundException(`User dengan ID ${id_user} tidak ditemukan`);
    }
    return user;
  }

  async update(
    id_user: number,
    updateUserDto: UpdateUserDto,
  ): Promise<SafeUser> {
    const user = await this.findOne(id_user);

    if (updateUserDto.username && updateUserDto.username !== user.username) {
      const duplicate = await this.userRepository.findOne({
        where: { username: updateUserDto.username },
        withDeleted: true,
      });
      if (duplicate) {
        throw new ConflictException(
          `Username ${updateUserDto.username} sudah digunakan`,
        );
      }
    }

    // Hash hanya ketika password baru dikirim, agar tidak terjadi double-hash
    const payload: Partial<User> = { ...updateUserDto };
    if (updateUserDto.password) {
      payload.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const updated = this.userRepository.merge(user, payload);
    const saved = await this.userRepository.save(updated);
    return this.sanitizeUser(saved);
  }

  async remove(id_user: number): Promise<{ message: string }> {
    await this.findOne(id_user);
    await this.userRepository.softDelete({ id_user });
    return { message: `User dengan ID ${id_user} berhasil dihapus` };
  }

  // Query khusus AuthService untuk mengambil kolom password yang bertanda select: false
  async findByUsername(username: string): Promise<User | null> {
    return await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :username', { username })
      .getOne();
  }

  private sanitizeUser(user: User): SafeUser {
    return {
      id_user: user.id_user,
      username: user.username,
      nama: user.nama,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt ?? null,
    };
  }
}
