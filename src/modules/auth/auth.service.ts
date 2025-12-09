import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaClient) { }
    async generatechucvu(): Promise<string> {
        const prefix = 'CV';

        // Lấy tất cả mã công ty bắt đầu bằng CTTT
        const allCompanies = await this.prisma.chucvu.findMany({
            where: { machucvu: { startsWith: prefix } },
            select: { machucvu: true }
        });

        let maxNumber = 0;
        for (const c of allCompanies) {
            const num = parseInt(c.machucvu.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxNumber) maxNumber = num;
        }

        // Sinh mã mới +1
        const newNumber = maxNumber + 1;
        return prefix + newNumber.toString().padStart(3, '0');
    }

    async generatenguoidung(): Promise<string> {
        const prefix = 'ND';

        // Lấy tất cả mã công ty bắt đầu bằng CTTT
        const allCompanies = await this.prisma.nguoidung.findMany({
            where: { manguoidung: { startsWith: prefix } },
            select: { manguoidung: true }
        });

        let maxNumber = 0;
        for (const c of allCompanies) {
            const num = parseInt(c.manguoidung.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxNumber) maxNumber = num;
        }

        // Sinh mã mới +1
        const newNumber = maxNumber + 1;
        return prefix + newNumber.toString().padStart(3, '0');
    }
    async generatetrangweb(): Promise<string> {
        const prefix = 'TW';

        // Lấy tất cả mã công ty bắt đầu bằng CTTT
        const allCompanies = await this.prisma.trangweb.findMany({
            where: { matrang: { startsWith: prefix } },
            select: { matrang: true }
        });

        let maxNumber = 0;
        for (const c of allCompanies) {
            const num = parseInt(c.matrang.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxNumber) maxNumber = num;
        }

        // Sinh mã mới +1
        const newNumber = maxNumber + 1;
        return prefix + newNumber.toString().padStart(3, '0');
    }
    async generatechucnang(): Promise<string> {
        const prefix = 'CN';

        // Lấy tất cả mã công ty bắt đầu bằng CTTT
        const allCompanies = await this.prisma.chucnang.findMany({
            where: { machucnang: { startsWith: prefix } },
            select: { machucnang: true }
        });

        let maxNumber = 0;
        for (const c of allCompanies) {
            const num = parseInt(c.machucnang.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxNumber) maxNumber = num;
        }

        // Sinh mã mới +1
        const newNumber = maxNumber + 1;
        return prefix + newNumber.toString().padStart(3, '0');
    }
    async generatenhomquyen(): Promise<string> {
        const prefix = 'NQ';

        // Lấy tất cả mã công ty bắt đầu bằng CTTT
        const allCompanies = await this.prisma.nhomquyen.findMany({
            where: { manhomquyen: { startsWith: prefix } },
            select: { manhomquyen: true }
        });

        let maxNumber = 0;
        for (const c of allCompanies) {
            const num = parseInt(c.manhomquyen.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxNumber) maxNumber = num;
        }

        // Sinh mã mới +1
        const newNumber = maxNumber + 1;
        return prefix + newNumber.toString().padStart(3, '0');
    }





    async addChucVu(data: any) {
        data.machucvu = await this.generatechucvu();
        data.ngaytao = new Date().toISOString();
        return this.prisma.chucvu.create({ data });
    }

    updateChucVu(machucvu: string, data: any) {
        data.ngaycapnhat = new Date();
        return this.prisma.chucvu.update({ where: { machucvu }, data: { ...data } });
    }

    deleteChucVu(machucvu: string) {
        return this.prisma.chucvu.delete({ where: { machucvu } });
    }
    async getFullChucVu() {
        return this.prisma.chucvu.findMany();
    }

    // Người dùng 
    async addUser(data: any) {
        // Tạo mã người dùng tự động
        data.manguoidung = await this.generatenguoidung();

        // Kiểm tra tài khoản đã tồn tại chưa
        const taikhoan = data.taikhoan;
        const xacthuc = await this.prisma.nguoidung.findFirst({
            where: { taikhoan }
        });

        if (xacthuc) {
            return { result: "no", message: "Tài khoản đã tồn tại" };
        }

        // 🔐 Mã hóa mật khẩu trước khi lưu
        if (data.matkhau) {
            data.matkhau = await bcrypt.hash(data.matkhau, 10);
        }

        // Lưu vào DB
        const nguoidung = await this.prisma.nguoidung.create({ data });

        return { result: "oke", data: nguoidung };
    }



    async updateUser(manguoidung: string, data: any) {
        const taikhoan = data.taikhoan;

        // 1. Kiểm tra tài khoản trùng
        const xacthuc = await this.prisma.nguoidung.findFirst({ where: { taikhoan } });
        if (xacthuc && xacthuc.manguoidung !== manguoidung) {
            return { result: "no", message: "Tài khoản đã tồn tại" };
        }

        // 2. Nếu có mật khẩu mới → hash trước khi cập nhật
        if (data.matkhau) {
            data.matkhau = await bcrypt.hash(data.matkhau, 10);
        }

        // 3. Cập nhật người dùng
        const updatedUser = await this.prisma.nguoidung.update({
            where: { manguoidung },
            data
        });

        return { result: "oke", data: updatedUser };
    }

    deleteUser(manguoidung: string) {
        return this.prisma.nguoidung.delete({ where: { manguoidung } });
    }
    async getFullUsers() {
        return this.prisma.nguoidung.findMany({
            include: {
                chucvu: true,
                chitietnhomquyennguoidung: {
                    include: {
                        nhomquyen: {
                            include: {
                                chitietnhomquyenchucnang: {
                                    include: {
                                        chucnang: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }

    async findUserByCredentials(taikhoan: string, matkhau: string) {
        try {
            // 1. Tìm tài khoản theo tên đăng nhập
            const user = await this.prisma.nguoidung.findFirst({
                where: { taikhoan },
                include: {
                    chucvu: true,
                    chitietnhomquyennguoidung: {
                        include: {
                            nhomquyen: {
                                include: {
                                    chitietnhomquyenchucnang: {
                                        include: { chucnang: true }
                                    }
                                }
                            }
                        }
                    }
                }
            });

            if (!user) return null;

            // 2. So sánh mật khẩu với hash trong DB
            const dungMatKhau = await bcrypt.compare(matkhau, user.matkhau);
            if (!dungMatKhau) return null;

            // 3. THÊM mật khẩu gốc vào dữ liệu trả về (theo yêu cầu của bạn)
            return {
                ...user,
                matkhau_goc: matkhau   // <<< mật khẩu gốc người dùng nhập vào
            };

        } catch (error) {
            console.error("Lỗi đăng nhập:", error);
            return null;
        }
    }


    async hienthinguoidung(manguoidung: string, matkhau: string) {

        // 1. Lấy user theo mã người dùng
        const user = await this.prisma.nguoidung.findFirst({
            where: { manguoidung },
            include: {
                chucvu: true,
                chitietnhomquyennguoidung: {
                    include: {
                        nhomquyen: true
                    }
                }
            }
        });

        if (!user) return null;

        // 2. So sánh mật khẩu gốc với mật khẩu hash trong DB
        const dung = await bcrypt.compare(matkhau, user.matkhau);
        if (!dung) return null;

        // 3. Nếu bạn muốn trả về mật khẩu gốc thay vì hash
        return {
            ...user,
            matkhau: matkhau
        };
    }

    async doiMatKhau(manguoidung: string, matkhaucu: string, matkhaumoi: string) {
        try {
            // Kiểm tra dữ liệu đầu vào
            if (!matkhaucu || !matkhaumoi) {
                return { result: 'no', message: 'Vui lòng nhập đầy đủ mật khẩu cũ và mật khẩu mới' };
            }

            // 1. Tìm người dùng theo mã
            const user = await this.prisma.nguoidung.findFirst({
                where: { manguoidung: manguoidung },
            });

            if (!user) {
                return { result: 'no', message: 'Không tìm thấy người dùng' };
            }

            // 2. Kiểm tra mật khẩu cũ (so sánh với hash trong DB)
            const dungMatKhau = await bcrypt.compare(matkhaucu, user.matkhau);

            if (!dungMatKhau) {
                return { result: 'no', message: 'Mật khẩu cũ không đúng' };
            }

            // 3. Mã hóa mật khẩu mới
            const matkhaumoiHash = await bcrypt.hash(matkhaumoi, 10);

            // 4. Cập nhật mật khẩu mới vào DB
            await this.prisma.nguoidung.update({
                where: { manguoidung: manguoidung },
                data: { matkhau: matkhaumoiHash },
            });

            return { result: 'oke', message: 'Đổi mật khẩu thành công' };

        } catch (error) {
            console.error("Lỗi đổi mật khẩu:", error);
            return { result: 'error', message: 'Đã xảy ra lỗi, vui lòng thử lại sau' };
        }
    }



    // quản lý chức năng 
    async addChucNang(data: any) {
        data.machucnang = await this.generatechucnang();
        return this.prisma.chucnang.create({ data });
    }

    updateChucNang(machucnang: string, data: any) {
        return this.prisma.chucnang.update({ where: { machucnang }, data });
    }

    deleteChucNang(machucnang: string) {
        return this.prisma.chucnang.delete({ where: { machucnang } });
    }
    async getFullChucNang() {
        return this.prisma.chucnang.findMany();
    }

    // quản lý nhóm quyền 
    async addNhomQuyen(data: any) {
        data.manhomquyen = await this.generatenhomquyen();
        return this.prisma.nhomquyen.create({ data });
    }

    updateNhomQuyen(manhomquyen: string, data: any) {
        return this.prisma.nhomquyen.update({ where: { manhomquyen }, data });
    }

    deleteNhomQuyen(manhomquyen: string) {
        return this.prisma.nhomquyen.delete({ where: { manhomquyen } });
    }

    async getFullNhomQuyen() {
        return this.prisma.nhomquyen.findMany({
            include: {
                chitietnhomquyennguoidung: {
                    include: {
                        nguoidung: {
                            include: {
                                chucvu: true
                            }
                        }
                    }
                },
                chitietnhomquyenchucnang: {
                    include: {
                        chucnang: true
                    }
                }
            }
        });
    }

    // quản lý chi tiết nhóm quyền người dùng 
    addChiTietNhomQuyenNguoiDung(data: any) {
        return this.prisma.chitietnhomquyennguoidung.create({ data });
    }

    deleteChiTietNhomQuyenNguoiDung(manguoidung: string, manhomquyen: string) {
        return this.prisma.chitietnhomquyennguoidung.delete({
            where:
                { manguoidung_manhomquyen: { manguoidung, manhomquyen } }
        });
    }
    async getFullChiTietNhomQuyenNguoiDung() {
        return this.prisma.chitietnhomquyennguoidung.findMany({
            include: {
                nguoidung: {
                    include: {
                        chucvu: true
                    }
                },
            }
        });
    }

    // quản lý chi tiết nhóm quyền chucnang
    addChiTietNhomQuyenChucNang(data: any) {
        return this.prisma.chitietnhomquyenchucnang.create({ data });
    }

    deleteChiTietNhomQuyenChucNang(manhomquyen: string, machucnang: string) {
        return this.prisma.chitietnhomquyenchucnang.delete({
            where:
                { machucnang_manhomquyen: { machucnang, manhomquyen } }
        });
    }
    async getFullChiTietChucNang() {
        return this.prisma.chitietnhomquyenchucnang.findMany({
            include: {
                chucnang: true
            },
        });
    }
}
