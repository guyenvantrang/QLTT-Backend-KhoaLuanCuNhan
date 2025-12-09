import { Controller, Get, Post, Patch, Delete, Body, Param, Query, ParseIntPipe, Put, Req, UseInterceptors, UploadedFile } from '@nestjs/common';
import { StudentService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationStudentDto } from './dto/pagination-student.dto';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { UseGuards } from '@nestjs/common';
import { GuiYeuCauDto } from './dto/gui-yeu-cau.dto';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('Students')
@Controller('student')
export class StudentController {
  constructor(private readonly usersService: StudentService) { }

  // GET all students
  @ApiOperation({ summary: 'Get a list of all students' })
  @Get('get-data-all/:page/:limit')
  findAll(@Param('page') page: number, @Param('limit') limit: number) {
    return this.usersService.getAll(page, limit);
  }

  // GET student by ID
  @ApiOperation({ summary: 'Get student information by student ID' })
  @Get('get-by-id/:masv')
  findOne(@Param('masv') masv: string) {
    return this.usersService.getById(masv);
  }
  // GET student by ID
  @ApiOperation({ summary: 'Get student information by student ID' })
  @Get('lay-sinh-vien-theo-dot-dang-ki/:madot')
  laysinhvientheodot(@Param('madot') madot: string) {
    return this.usersService.getTotalRegistered(madot);
  }
  // POST create a new student
  @ApiOperation({ summary: 'Create a new student' })
  @Post('/create-new-student')
  create(@Body() dto: CreateStudentDto) {
    return this.usersService.create(dto);
  }

  // PATCH update a student
  @ApiOperation({ summary: 'Update student information by student ID' })
  @Patch('update-student/:masv')
  update(@Param('masv') masv: string, @Body() dto: UpdateStudentDto) {
    return this.usersService.update(masv, dto);
  }

  // DELETE a student
  @ApiOperation({ summary: 'Delete a student by student ID' })
  @Delete('delete-student/:masv')
  remove(@Param('masv') masv: string) {
    return this.usersService.remove(masv);
  }
  // GET search students by keyword (code or name)
  @ApiOperation({ summary: 'Search students by code or name (partial match, case-insensitive)' })
  @Get('search/:keyword')
  search(@Param('keyword') keyword: string) {
    return this.usersService.search(keyword);
  }

  // GET students with pagination
  @ApiOperation({ summary: 'Get students with pagination' })
  @Get('paginate')
  paginate(@Query() dto: PaginationStudentDto) {
    return this.usersService.paginate(dto);
  }
  // GET total pages
  @ApiOperation({ summary: 'Get total number of pages for students' })
  @Get('count-pages/:limit')
  async countPages(@Param('limit') limit: number) {
    return this.usersService.countPages(limit);
  }

  // GET total pages
  @ApiOperation({ summary: 'Get total number of pages for students' })
  @Get('lay-sinh-vien-phan-bo/:madot/:madotphanbo')
  async laysinhvienphanbo(@Param('madot') madot: string, @Param('madotphanbo') madotphanbo: string) {
    return this.usersService.laysinhviendephanbo(madot, madotphanbo);
  }



  // 2. Tổng số sinh viên đã có công ty
  @ApiOperation({ summary: 'Get total number of students with company' })
  @Get('sinh-vien-rong/:madot')
  async laysinhviennull(@Param('madot') madot: string) {
    return this.usersService.laydanhsachsinhviennull(madot);
  }

  // 2. Tổng số sinh viên đã có công ty
  @ApiOperation({ summary: 'Get total number of students with company' })
  @Get('tong-sinh-vien-co-cong-ty/:madot')
  async getTotalWithCompany(@Param('madot') madot: string) {
    return this.usersService.getTotalWithCompany(madot);
  }

  // 3. Tổng số sinh viên chưa có công ty
  @ApiOperation({ summary: 'Get total number of students without company' })
  @Get('tong-sinh-vien-chua-co-cong-ty/:madot')
  async getTotalWithoutCompany(@Param('madot') madot: string) {
    return this.usersService.getTotalWithoutCompany(madot);
  }

  // 4. Tổng tin nhắn chưa đọc
  @ApiOperation({ summary: 'Get total unread messages' })
  @Get('tong-tin-nhan-chua-doc/:madot')
  async getUnreadMessages(@Param('madot') madot: string) {
    return this.usersService.getUnreadMessages(madot);
  }

  // 5. Tổng phỏng vấn đầu
  @ApiOperation({ summary: 'Get total initial interviews' })
  @Get('tong-phong-van-dau/:madot')
  async getInitialInterviews(@Param('madot') madot: string) {
    return this.usersService.getInitialInterviews(madot);
  }

  // 6. Tổng số sinh viên rớt và tổng lần rớt
  @ApiOperation({ summary: 'Get total failed students and attempts' })
  @Get('tong-sinh-vien-rot/:madot')
  async getFailedStudents(@Param('madot') madot: string) {
    return this.usersService.getFailedStudents(madot);
  }

  // 7. Tổng số sinh viên chưa có kết quả
  @ApiOperation({ summary: 'Get total students with no result' })
  @Get('tong-chua-co-ket-qua/:madot')
  async getNoResult(@Param('madot') madot: string) {
    return this.usersService.getNoResult(madot);
  }



  // 7. Tổng số sinh viên chưa có kết quả
  @ApiOperation({ summary: 'Get total students with no result' })
  @Get('lay-sinh-vien-phan-bo-gv/:madot')
  async LaySinhVienPhanBoGiangVien(@Param('madot') madot: string) {
    return this.usersService.laysinhviendephanbogiangvien(madot);
  }


  @ApiOperation({ summary: 'Get total students with no result' })
  @Get('lay-sinh-vien-xet-duyet')
  async laysinhvienxetduyet() {
    return this.usersService.laydanhsachxetduyet();
  }



  @ApiOperation({ summary: 'Get total students with no result' })
  @UseGuards(AuthGuard('jwt'))
  @Get('lay-het')
  async layhet(@Req() req) {
    const masvFromToken = req.user.masv;
    return this.usersService.laystatcalienquandensinhvien(masvFromToken);
  }


  // 1️⃣ Gửi yêu cầu xét duyệt
  @Post('gui-yeu-cau')
  async guiYeuCau(@Body() data: GuiYeuCauDto) {
    return this.usersService.guiyeucau(data);
  }

  // 2️⃣ Lấy danh sách tất cả yêu cầu xét duyệt
  @Get('danh-sach')
  async layDanhSach() {
    return this.usersService.laydanhsachxetduyet();
  }

  // 3️⃣ Lọc theo trạng thái
  @Get('loc/:trangthai')
  async locTheoTrangThai(@Query('trangthai') trangthai: string) {
    return this.usersService.loctheotrangthai(trangthai);
  }

  // 4️⃣ Xét duyệt sinh viên, tạo tài khoản
  @Patch('xet-duyet-dau/:maxd')
  async xetDuyetDau(@Param('maxd') maxd: string, @Body() data: GuiYeuCauDto) {
    return this.usersService.xetduyetdau(maxd, data);
  }

  // 5️⃣ Xét duyệt theo ý định (cập nhật trạng thái và thông báo)
  @Patch('xet-duyet/:maxd')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        trangthai: { type: 'string' },
        thongbao: { type: 'string' },
      },
      required: ['trangthai']
    }
  })
  async xetDuyetTheoYdinh(
    @Param('maxd') maxd: string,
    @Body() body: { trangthai: string; thongbao: string },
  ) {
    const { trangthai, thongbao } = body;
    console.log('Body nhận được:', body); // kiểm tra log
    return this.usersService.xetduyettheoydinh(maxd, trangthai, thongbao);
  }
  @UseGuards(AuthGuard('jwt'))
  @Put('doi-mat-khau')
  async doiMatKhau(
    @Req() req,
    @Body() body: { matkhaucu: string; matkhaumoi: string }
  ) {
    const masvFromToken = req.user.masv;
    const { matkhaucu, matkhaumoi } = body;

    // Gọi service doimatkhau
    const result = await this.usersService.doimatkhau(matkhaumoi, matkhaucu, masvFromToken);

    return result;
  }
  @UseGuards(AuthGuard('jwt'))
  @Put('cap-nhat-thong-tin')
  async capNhatThongTin(
    @Req() req,
    @Body() body: { email: string; sdt: string; diachi: string; lat: number; long: number, chuyennganh: string }
  ) {
    const masvFromToken = req.user.masv;
    const { email, sdt, diachi, chuyennganh, lat, long } = body;
    const result = await this.usersService.capnhatthongtinsinhvien(
      masvFromToken,
      email,
      sdt,
      diachi,
      chuyennganh,
      lat,
      long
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
    const masvFromToken = req.user.masv;
    return this.usersService.nhanhinhanh(masvFromToken, file);
  }
  @UseGuards(AuthGuard('jwt'))
  @Get('get-avatar')
  layAvatar(@Req() req,) {
    const masvFromToken = req.user.masv;
    return this.usersService.layHinhanh(masvFromToken);
  }
  @UseGuards(AuthGuard('jwt'))
  @Delete('delete-avatar')
  xoaAvatar(@Req() req) {
    const masv = req.user.masv;
    return this.usersService.xoaAvatar(masv);
  }


  @Get('dang-nhap-sinh-vien/:masv/:matkhau')
  async sinhviendangnhap(@Param('masv') masv: string, @Param('matkhau') matkhau: string) {
    return this.usersService.sinhviendangnhap(masv, matkhau);
  }
}
