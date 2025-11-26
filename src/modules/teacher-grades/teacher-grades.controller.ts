import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { TeacherGradesService } from './teacher-grades.service';
import { UpdateTeacherGradesDto } from './dto/update-teacher-grades.dto';

@Controller('TeacherGrades')
export class TeacherGradesController {
  constructor(private readonly usersService: TeacherGradesService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':madiem')
  findOne(@Param('madiem') madiem: string) {
    return this.usersService.getById(madiem);
  }
  @Put('giangvienchamdiem')
  async update(@Body() dto: UpdateTeacherGradesDto) {
    try {
      const updated = await this.usersService.update(dto);
      return {
        success: true,
        data: updated,
        message: 'Cập nhật thành công',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Lỗi khi cập nhật',
      };
    }
  }

}
