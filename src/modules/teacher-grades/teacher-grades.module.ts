import { Module } from '@nestjs/common';
import { TeacherGradesService } from './teacher-grades.service';
import { TeacherGradesController } from './teacher-grades.controller';

@Module({
  controllers: [TeacherGradesController],
  providers: [TeacherGradesService],
  exports: [TeacherGradesService], 
})
export class TeacherGradesModule {} 
