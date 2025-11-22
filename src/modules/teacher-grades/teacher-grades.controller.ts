import { Controller, Get, Param } from '@nestjs/common';
import { TeacherGradesService } from './teacher-grades.service';

@Controller('TeacherGrades')
export class TeacherGradesController {
  constructor(private readonly usersService: TeacherGradesService) {}

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':madiem')
  findOne(@Param('madiem') madiem: string) {
    return this.usersService.getById(madiem);
  }
}
