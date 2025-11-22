import { Controller, Get, Param, Post, Put, Delete, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ManageDto, ChucVuDto, NguoiDungDto, TrangWebDto, ChucNangDto, NhomQuyenDto, ChiTietNhomQuyenDto } from './dto/auth.dto';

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

    // -------------------- Trang web --------------------
    @ApiOperation({ summary: 'Thêm trang web' })
    @Post('TrangWeb')
    @ApiBody({ type: TrangWebDto })
    addTrangWeb(@Body() data: TrangWebDto) {
        return this.usersService.addTrangWeb(data);
    }

    @ApiOperation({ summary: 'Cập nhật trang web' })
    @Put('TrangWeb/:matrang')
    updateTrangWeb(@Param('matrang') matrang: string, @Body() data: TrangWebDto) {
        return this.usersService.updateTrangWeb(matrang, data);
    }

    @ApiOperation({ summary: 'Xóa trang web' })
    @Delete('TrangWeb/:matrang')
    deleteTrangWeb(@Param('matrang') matrang: string) {
        return this.usersService.deleteTrangWeb(matrang);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ trang web' })
    @Get('TrangWeb')
    getFullTrangWeb() {
        return this.usersService.getFullTrangWeb();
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

    // -------------------- Chi tiết nhóm quyền --------------------
    @ApiOperation({ summary: 'Thêm chi tiết nhóm quyền' })
    @Post('ChiTietNhomQuyen')
    @ApiBody({ type: ChiTietNhomQuyenDto })
    addChiTietNhomQuyen(@Body() data: ChiTietNhomQuyenDto) {
        return this.usersService.addChiTietNhomQuyen(data);
    }

    @ApiOperation({ summary: 'Cập nhật chi tiết nhóm quyền' })
    @Put('ChiTietNhomQuyen/:machucnang/:manguoidung/:manhomquyen/:matrang')
    updateChiTietNhomQuyen(
        @Param('machucnang') machucnang: string,
        @Param('manguoidung') manguoidung: string,
        @Param('manhomquyen') manhomquyen: string,
        @Param('matrang') matrang: string,
    ) {
        return this.usersService.updateChiTietNhomQuyen(machucnang, manguoidung, manhomquyen, matrang);
    }

    @ApiOperation({ summary: 'Xóa chi tiết nhóm quyền' })
    @Delete('ChiTietNhomQuyen/:machucnang/:manguoidung/:manhomquyen/:matrang')
    deleteChiTietNhomQuyen(
        @Param('machucnang') machucnang: string,
        @Param('manguoidung') manguoidung: string,
        @Param('manhomquyen') manhomquyen: string,
        @Param('matrang') matrang: string,
    ) {
        return this.usersService.deleteChiTietNhomQuyen(machucnang, manguoidung, manhomquyen, matrang);
    }

    @ApiOperation({ summary: 'Lấy toàn bộ chi tiết nhóm quyền' })
    @Get('ChiTietNhomQuyen')
    getFullChiTietNhomQuyen() {
        return this.usersService.getFullChiTietNhomQuyen();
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
