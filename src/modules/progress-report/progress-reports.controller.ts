import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ProgressReportsService } from './progress-reports.service';
import { ApiOperation } from '@nestjs/swagger';
import {CreatProgressReportDto} from "./dto/create-progress-reports.dto"
import {UpdateProgressReportDto} from "./dto/update-progress-reports.dto"

@Controller('ProgressReports')
export class ProgressReportsController {
  constructor(private readonly usersService: ProgressReportsService) {}

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':mabaocao')
  findOne(@Param('mabaocao') mabaocao: string) {
    return this.usersService.getById(mabaocao);
  }
  // CREATE new company
    @ApiOperation({ summary: 'Tạo báo cáo' })
    @Post('create-report')
    create(@Body() dto: CreatProgressReportDto) {
      return this.usersService.create(dto);
    }
  
    // UPDATE existing company
    @ApiOperation({ summary: 'Update an existing report' })
    @Patch('update-report/:mabaocao')
    update(@Param('mabaocao') mabaocao: string, @Body() dto: UpdateProgressReportDto) {
      return this.usersService.update(mabaocao, dto);
    }
  
    // DELETE company
    @ApiOperation({ summary: 'Delete a report by ID' })
    @Delete('delete-report/:mabaocao')
    remove(@Param('mabaocao') mabaocao: string) {
      return this.usersService.remove(mabaocao);
    }
}
