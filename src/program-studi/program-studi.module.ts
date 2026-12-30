import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgramStudi } from './entities/program-studi.entity.js';
import { ProgramStudiController } from './program-studi.controller.js';
import { ProgramStudiService } from './program-studi.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProgramStudi])],
  controllers: [ProgramStudiController],
  providers: [ProgramStudiService],
  exports: [TypeOrmModule],
})
export class ProgramStudiModule {}
