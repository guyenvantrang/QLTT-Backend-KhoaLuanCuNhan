import { Module } from '@nestjs/common';
import { TeacherService } from './teachers.service';
import { TeacherController } from './teachers.controller';

@Module({
  controllers: [TeacherController],
  providers: [TeacherService],
  exports: [TeacherService], 
})
export class TeacherModule {} 
