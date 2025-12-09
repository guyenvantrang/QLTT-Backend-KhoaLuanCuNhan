import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Put, Req, UseInterceptors, UploadedFile } from '@nestjs/common';
import { TeacherService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teachers.dto';
import { UpdateTeacherDto } from './dto/update-teachers.dto';
import { PaginationTeacherDto } from './dto/pagination-teachers.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';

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

  // PATCH update a teacher
  @ApiOperation({ summary: 'Update teacher information by teacher ID' })
  @Patch('/chuyendoigiangvien/:magiangvienmoi/:madot/:masv')
  chuyendoisinhvien(
    @Param('magiangvienmoi') magiangvienmoi: string,
    @Param('madot') madot: string,
    @Param('masv') masv: string,) {
    return this.teacherService.doigiangvien(magiangvienmoi, madot, masv);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('full')
  async getFullInfo(@Req() req) {
    const masvFromToken = req.user.magv;
    return await this.teacherService.getLecturerDetails(masvFromToken);
  }



  @UseGuards(AuthGuard('jwt'))
  @Put('doi-mat-khau')
  async doiMatKhau(
    @Req() req,
    @Body() body: { matkhaucu: string; matkhaumoi: string }
  ) {
    const masvFromToken = req.user.magv;
    const { matkhaucu, matkhaumoi } = body;

    // Gọi service doimatkhau
    const result = await this.teacherService.doimatkhau(matkhaumoi, matkhaucu, masvFromToken);

    return result;
  }
  @UseGuards(AuthGuard('jwt'))
  @Put('cap-nhat-thong-tin')
  async capNhatThongTin(
    @Req() req,
    @Body() body: { email: string; sdt: string; diachi: string; lat: number; long: number, chuyennganh: string }
  ) {
    const masvFromToken = req.user.magv;
    const { email, sdt } = body;
    const result = await this.teacherService.capnhatthongtingiangvien(
      masvFromToken,
      email,
      sdt,
    );

    return result;
  }


  @UseGuards(AuthGuard('jwt'))
  @Post('upload-avatar')
  @UseInterceptors(FileInterceptor('image'))
  uploadAvatar(
    @Req() req,
    @UploadedFile() file: Express.Multer.File
  ) {
    const masvFromToken = req.user.magv;
    return this.teacherService.nhanhinhanh(masvFromToken, file);
  }
  @UseGuards(AuthGuard('jwt'))
  @Get('get-avatar')
  layAvatar(@Req() req,) {
    const masvFromToken = req.user.magv;
    return this.teacherService.layHinhanh(masvFromToken);
  }
  @UseGuards(AuthGuard('jwt'))
  @Delete('delete-avatar')
  xoaAvatar(@Req() req) {
    const masv = req.user.magv;
    return this.teacherService.xoaAvatar(masv);
  }

  @Get('dang-nhap-giangvien/:magiangvien/:matkhau')
  async sinhviendangnhap(@Param('magiangvien') magiangvien: string, @Param('matkhau') matkhau: string) {
    return this.teacherService.giangviendangnhap(magiangvien, matkhau);
  }
}
