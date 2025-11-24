import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { TeacherService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teachers.dto';
import { UpdateTeacherDto } from './dto/update-teachers.dto';
import { PaginationTeacherDto } from './dto/pagination-teachers.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Teachers')
@Controller('teacher')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) { }

  // GET all teachers
  @ApiOperation({ summary: 'Get a list of all teachers' })
  @Get('get-data-all')
  findAll() {
    return this.teacherService.getAll();
  }

  // GET teacher by ID
  @ApiOperation({ summary: 'Get teacher information by teacher ID' })
  @Get('get-by-id/:magiangvien')
  findOne(@Param('magiangvien') magiangvien: string) {
    return this.teacherService.getById(magiangvien);
  }

  // POST create a new teacher
  @ApiOperation({ summary: 'Create a new teacher' })
  @Post('/create-new-teacher')
  create(@Body() data: CreateTeacherDto) {
    return this.teacherService.create(data);
  }

  // PATCH update a teacher
  @ApiOperation({ summary: 'Update teacher information by teacher ID' })
  @Patch('/update-teacher/:magiangvien')
  update(@Param('magiangvien') magiangvien: string, @Body() dto: UpdateTeacherDto) {
    return this.teacherService.update(magiangvien, dto);
  }

  // DELETE a teacher
  @ApiOperation({ summary: 'Delete a teacher by teacher ID' })
  @Delete('delete-teacher/:magiangvien')
  remove(@Param('magiangvien') magiangvien: string) {
    return this.teacherService.remove(magiangvien);
  }

  // GET search teachers by keyword
  @ApiOperation({ summary: 'Search teachers by code or name (partial match, case-insensitive)' })
  @Get('search/:keyword')
  search(@Param('keyword') keyword: string) {
    return this.teacherService.search(keyword);
  }

  // GET teachers with pagination
  @ApiOperation({ summary: 'Get teachers with pagination' })
  @Get('paginate')
  paginate(@Query() dto: PaginationTeacherDto) {
    return this.teacherService.paginate(dto);
  }

  // GET total pages
  @ApiOperation({ summary: 'Get total pages for teachers' })
  @Get('count-pages/:limit')
  async countPages(@Param('limit') limit: number) {
    return this.teacherService.countPages(limit);
  }

  // GET total pages
  @ApiOperation({ summary: 'Get total pages for teachers' })
  @Get('lay-giang-vien-phan-bo')
  async LayGiangVienPhanBo() {
    return this.teacherService.laygiangviendephanbo();
  }



  @Get('full/:magiangvien')
  async getFullInfo(@Param('magiangvien') magiangvien: string) {
    return await this.teacherService.getLecturerDetails(magiangvien);
  }

  @Get('dang-nhap-giangvien/:magiangvien/:matkhau')
  async sinhviendangnhap(@Param('magiangvien') magiangvien: string, @Param('matkhau') matkhau: string) {
    return this.teacherService.sinhviendangnhap(magiangvien, matkhau);
  }
}
