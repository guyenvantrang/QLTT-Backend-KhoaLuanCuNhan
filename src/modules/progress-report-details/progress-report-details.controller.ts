import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ProgressReportDetailsService } from './progress-report-details.service';
import { UpdateProgressReportDetailDto } from './dto/update-progress-report-details.dto';
import { CreatProgressReportDetailDto } from "./dto/create-progress-report-details.dto"
import { ApiOperation } from '@nestjs/swagger';

@Controller('ProgressReportDetails')
export class ProgressReportDetailsController {
  constructor(private readonly usersService: ProgressReportDetailsService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':machitiet')
  findOne(@Param('machitiet') machitiet: string) {
    return this.usersService.getById(machitiet);
  }
  // CREATE new company
  @ApiOperation({ summary: 'Create a new report detail (auto-generate code)' })
  @Post('create-report-detail')
  create(@Body() dto: CreatProgressReportDetailDto) {
    return this.usersService.create(dto);
  }

  // UPDATE existing company
  @ApiOperation({ summary: 'Update an existing report detail' })
  @Patch('update-report-detail')
  update(@Body() dto: UpdateProgressReportDetailDto) {
    return this.usersService.update( dto);
  }

  // DELETE company
  @ApiOperation({ summary: 'Delete a report detail by ID' })
  @Delete('delete-report-detail/:machitiet')
  remove(@Param('machitiet') macongty: string) {
    return this.usersService.remove(macongty);
  }

  @ApiOperation({ summary: 'Lecturers Evaluate Progress' })
  @Patch('lecturers-evaluate-progress/:machitiet/:giangviendanhgia')
  LecturersEvaluateProgress_(@Param('machitiet') machitiet: string, @Param('giangviendanhgia') giangviendanhgia: string) {
    return this.usersService.LecturersEvaluateProgress(machitiet, giangviendanhgia);
  }

  @ApiOperation({ summary: 'Instructor Confirmed' })
  @Patch('instructor-confirmed/:machitiet')
  InstructorConfirmed(@Param('machitiet') machitiet: string) {
    return this.usersService.InstructorConfirmed(machitiet);
  }
}
