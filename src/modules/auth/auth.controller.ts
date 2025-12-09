import { Controller, Get, Param, Post, Put, Delete, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ChucVuDto, NguoiDungDto, ChucNangDto, NhomQuyenDto, ChiTietNhomQuyenChucNangDto, ChiTietNhomQuyenNguoiDungDto } from './dto/auth.dto';

@ApiTags('Auth & Manage')
@Controller('Auth')
export class AuthController {
    constructor(private readonly usersService: AuthService) { }
    // -------------------- Chức vụ --------------------
    @ApiOperation({ summary: 'Thêm chức vụ' })
    @Post('ChucVu')
    @ApiBody({ type: ChucVuDto })
    addChucVu(@Body() data: ChucVuDto) {
        return this.usersService.addChucVu(data);
    }

    @ApiOperation({ summary: 'Cập nhật chức vụ' })
    @Put('ChucVu/:machucvu')
    updateChucVu(@Param('machucvu') machucvu: string, @Body() data: ChucVuDto) {
        return this.usersService.updateChucVu(machucvu, data);
    }

    @ApiOperation({ summary: 'Xóa chức vụ' })
    @Delete('ChucVu/:machucvu')
    deleteChucVu(@Param('machucvu') machucvu: string) {
        return this.usersService.deleteChucVu(machucvu);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ chức vụ' })
    @Get('ChucVu')
    getFullChucVu() {
        return this.usersService.getFullChucVu();
    }

    // -------------------- Người dùng --------------------
    @ApiOperation({ summary: 'Thêm người dùng' })
    @Post('NguoiDung')
    @ApiBody({ type: NguoiDungDto })
    addUser(@Body() data: NguoiDungDto) {
        return this.usersService.addUser(data);
    }

    @ApiOperation({ summary: 'Cập nhật người dùng' })
    @Put('NguoiDung/:manguoidung')
    updateUser(@Param('manguoidung') manguoidung: string, @Body() data: NguoiDungDto) {
        return this.usersService.updateUser(manguoidung, data);
    }

    @ApiOperation({ summary: 'Xóa người dùng' })
    @Delete('NguoiDung/:manguoidung')
    deleteUser(@Param('manguoidung') manguoidung: string) {
        return this.usersService.deleteUser(manguoidung);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ người dùng' })
    @Get('NguoiDung')
    getFullUsers() {
        return this.usersService.getFullUsers();
    }



    // -------------------- Chức năng --------------------
    @ApiOperation({ summary: 'Thêm chức năng' })
    @Post('ChucNang')
    @ApiBody({ type: ChucNangDto })
    addChucNang(@Body() data: ChucNangDto) {
        return this.usersService.addChucNang(data);
    }

    @ApiOperation({ summary: 'Cập nhật chức năng' })
    @Put('ChucNang/:machucnang')
    updateChucNang(@Param('machucnang') machucnang: string, @Body() data: ChucNangDto) {
        return this.usersService.updateChucNang(machucnang, data);
    }

    @ApiOperation({ summary: 'Xóa chức năng' })
    @Delete('ChucNang/:machucnang')
    deleteChucNang(@Param('machucnang') machucnang: string) {
        return this.usersService.deleteChucNang(machucnang);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ chức năng' })
    @Get('ChucNang')
    getFullChucNang() {
        return this.usersService.getFullChucNang();
    }

    // -------------------- Nhóm quyền --------------------
    @ApiOperation({ summary: 'Thêm nhóm quyền' })
    @Post('NhomQuyen')
    @ApiBody({ type: NhomQuyenDto })
    addNhomQuyen(@Body() data: NhomQuyenDto) {
        return this.usersService.addNhomQuyen(data);
    }

    @ApiOperation({ summary: 'Cập nhật nhóm quyền' })
    @Put('NhomQuyen/:manhomquyen')
    updateNhomQuyen(@Param('manhomquyen') manhomquyen: string, @Body() data: NhomQuyenDto) {
        return this.usersService.updateNhomQuyen(manhomquyen, data);
    }

    @ApiOperation({ summary: 'Xóa nhóm quyền' })
    @Delete('NhomQuyen/:manhomquyen')
    deleteNhomQuyen(@Param('manhomquyen') manhomquyen: string) {
        return this.usersService.deleteNhomQuyen(manhomquyen);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ nhóm quyền' })
    @Get('NhomQuyen')
    getFullNhomQuyen() {
        return this.usersService.getFullNhomQuyen();
    }

    // -------------------- Chi tiết nhóm  chức năng --------------------
    @ApiOperation({ summary: 'Thêm chi tiết nhóm quyền chức năng' })
    @Post('them-chi-tiet-nhom-quyen-chuc-nang')
    @ApiBody({ type: ChiTietNhomQuyenChucNangDto })
    addChiTietNhomQuyenChucNang(@Body() data: ChiTietNhomQuyenChucNangDto) {
        return this.usersService.addChiTietNhomQuyenChucNang(data);
    }

    @ApiOperation({ summary: 'Xóa chi tiết nhóm quyền chức năng' })
    @Delete('xoa-chi-tiet-nhom-quyen-chuc-nang/:machucnang/:manhomquyen')
    deleteChiTietNhomQuyenChucNang(
        @Param('machucnang') machucnang: string,
        @Param('manhomquyen') manhomquyen: string,
    ) {
        return this.usersService.deleteChiTietNhomQuyenChucNang(manhomquyen, machucnang);
    }
    @ApiOperation({ summary: 'Lấy toàn bộ chi tiết nhóm quyền' })
    @Get('lay-chi-tiet-nhom-quyen-chuc-nang')
    getFullChiTietNhomQuyenChucNang() {
        return this.usersService.getFullChiTietChucNang();
    }

    // -------------------- Chi tiết nhóm quyền --------------------
    @ApiOperation({ summary: 'Thêm chi tiết nhóm quyền người dùng' })
    @Post('them-chi-tiet-nhom-quyen-nguoi-dung')
    @ApiBody({ type: ChiTietNhomQuyenNguoiDungDto })
    addChiTietNhomQuyen(@Body() data: ChiTietNhomQuyenNguoiDungDto) {
        return this.usersService.addChiTietNhomQuyenNguoiDung(data);
    }

    @ApiOperation({ summary: 'Xóa chi tiết nhóm quyền' })
    @Delete('xoa-chi-tiet-nhom-quyen-nguoi-dung/:manguoidung/:manhomquyen')
    deleteChiTietNhomQuyen(
        @Param('manguoidung') manguoidung: string,
        @Param('manhomquyen') manhomquyen: string,
    ) {
        return this.usersService.deleteChiTietNhomQuyenNguoiDung(manguoidung, manhomquyen);
    }
    @ApiOperation({ summary: 'Lấy toàn bộ chi tiết nhóm quyền' })
    @Get('lay-chi-tiet-nhom-quyen-nguoi-dung')
    getFullChiTietNhomQuyen() {
        return this.usersService.getFullChiTietNhomQuyenNguoiDung();
    }
    @ApiOperation({ summary: 'Lấy thông tin người dùng ' })
    @Get('laythongtinguoidung/:manguoidung/:matkhau')
    async laythongtinnguoidung(
        @Param('manguoidung') manguoidung: string,
        @Param('matkhau') matkhau: string
    ) {
        return this.usersService.hienthinguoidung(manguoidung, matkhau);
    }

    @ApiOperation({ summary: 'Đổi mật khẩu người dùng' })
    @Put('doimatkhau/:manguoidung')
    async doiMatKhau(
        @Param('manguoidung') manguoidung: string,
        @Body('matkhaucu') matkhaucu: string,
        @Body('matkhaumoi') matkhaumoi: string,
    ) {
        return this.usersService.doiMatKhau(manguoidung, matkhaucu, matkhaumoi);
    }

    // -------------------- Login --------------------
    @ApiOperation({ summary: 'Đăng nhập hệ thống + trả full quyền' })
    @Get('Login/:taikhoan/:matkhau')
    async login(
        @Param('taikhoan') taikhoan: string,
        @Param('matkhau') matkhau: string
    ) {
        return this.usersService.findUserByCredentials(taikhoan, matkhau);
    }

}
