import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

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
        data.manguoidung = await this.generatenguoidung();
        const taikhoan = data.taikhoan;
        const xacthuc = await this.prisma.nguoidung.findFirst({ where: { taikhoan } });
        if (xacthuc) {
            return { result: "no" }
        }
        return this.prisma.nguoidung.create({ data });
    }

    async updateUser(manguoidung: string, data: any) {
        const taikhoan = data.taikhoan;
        const xacthuc = await this.prisma.nguoidung.findFirst({ where: { taikhoan } });
        if (xacthuc && xacthuc.manguoidung !== manguoidung) {
            return { result: "no" }
        }
        return this.prisma.nguoidung.update({ where: { manguoidung }, data });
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
        return this.prisma.nguoidung.findFirst({
            where: {
                taikhoan,
                matkhau
            },
            include: {
                chucvu: true,
                chitietnhomquyennguoidung: {
                    include: {
                        nhomquyen: {
                            include: {
                                chitietnhomquyenchucnang: {
                                    include: {
                                        chucnang: true,
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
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
