import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { InterviewStatusService } from './interview-status.service';
import { ApiOperation } from '@nestjs/swagger';
import { CreateInterviewStatus } from "./dto/create-interview-status.dto"
import { UpdateInterviewStatus } from "./dto/update-interview-status.dto"

@Controller('InterviewStatus')
export class InterviewStatusController {
  constructor(private readonly usersService: InterviewStatusService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get('get-data/:madot/:madotphanbo/:masv/:matinhtrang')
  findOne(@Param('madot') madot: string, @Param('madotphanbo') madotphanbo: string,
    @Param('masv') masv: string, @Param('matinhtrang') matinhtrang: string) {
    return this.usersService.getById(madot, madotphanbo, masv, matinhtrang);
  }
  // CREATE new company
  @ApiOperation({ summary: 'Tạo tình trạng' })
  @Post('create-status')
  create(@Body() dto: CreateInterviewStatus) {
    return this.usersService.create(dto);
  }

  // UPDATE existing company
  @ApiOperation({ summary: 'Cập nhật tình trạng' })
  @Patch('update-status/:madot/:madotphanbo/:masv/:matinhtrang')
  update(@Param('madot') madot: string, @Param('madotphanbo') madotphanbo: string,
    @Param('masv') masv: string, @Param('matinhtrang') matinhtrang: string, @Body() dto: UpdateInterviewStatus) {
    return this.usersService.update(madot, madotphanbo, masv, matinhtrang, dto);
  }

  // DELETE company
  @ApiOperation({ summary: 'Xóa tình trạng' })
  @Delete('delete-status/:madot/:madotphanbo/:masv/:matinhtrang')
  remove(@Param('madot') madot: string, @Param('madotphanbo') madotphanbo: string,
    @Param('masv') masv: string, @Param('matinhtrang') matinhtrang: string) {
    return this.usersService.remove(madot, madotphanbo, masv, matinhtrang);
  }
}

