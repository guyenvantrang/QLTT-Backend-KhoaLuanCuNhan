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


    // async Login(taikhoan: string, matkhau: string) {
    //     const xacthuc = await this.prisma.nguoidung.findFirst({ where: { taikhoan, matkhau } });

    //     if (!xacthuc) {
    //         return { result: "No" }
    //     }
    //     return { result: "oke" }
    // }
    // quản lý chức vụ  
    async addChucVu(data: any) {
        data.machucvu = await this.generatechucvu();
        data.ngaytao = new Date();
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
        return this.prisma.chucvu.findMany({
            include: {
                // 1) Liên kết trực tiếp: Người dùng thuộc chức vụ
                nguoidung: {
                    include: {
                        // 2) Liên kết gián tiếp:
                        // Người dùng → Chi tiết nhóm quyền → Nhóm quyền
                        chitietnhomquyen: {
                            include: {
                                nhomquyen: true,

                                // 3) Chức năng được cấp quyền
                                chucnang: true,

                                // 4) Trang web liên quan đến chức năng
                                trangweb: true
                            }
                        }
                    }
                }
            }
        });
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
                // 1) Chức vụ người dùng
                chucvu: true,

                // 2) Chi tiết nhóm quyền (liên kết trực tiếp)
                chitietnhomquyen: {
                    include: {
                        // 3) Nhóm quyền (gián tiếp)
                        nhomquyen: true,

                        // 4) Chức năng (gián tiếp)
                        chucnang: true,

                        // 5) Trang web của chức năng (gián tiếp)
                        trangweb: true
                    }
                }
            }
        });
    }
    async findUserByCredentials(taikhoan: string, matkhau: string) {
        return this.prisma.nguoidung.findFirst({
            where: {
                taikhoan: taikhoan,
                matkhau: matkhau
            },
            include: {
                chucvu: true,

                chitietnhomquyen: {
                    include: {
                        nhomquyen: true,
                        chucnang: true,
                        trangweb: true
                    }
                }
            }
        });
    }



    // Quản lý trang web 
    async addTrangWeb(data: any) {
        data.ngaytao = new Date();
        data.ngaycapnhat = new Date;
        data.matrang = await this.generatetrangweb();
        return this.prisma.trangweb.create({ data });
    }

    updateTrangWeb(matrang: string, data: any) {
        data.ngaycapnhat = new Date;
        return this.prisma.trangweb.update({ where: { matrang }, data });
    }

    deleteTrangWeb(matrang: string) {
        return this.prisma.trangweb.delete({ where: { matrang } });
    }
    async getFullTrangWeb() {
        return this.prisma.trangweb.findMany({
            include: {
                // 1) Liên kết trực tiếp → Chức năng
                chucnang: {
                    include: {
                        // 2) Liên kết gián tiếp → Chi tiết nhóm quyền của chức năng
                        chitietnhomquyen: {
                            include: {
                                // 3) Nhóm quyền
                                nhomquyen: true,

                                // 4) Người dùng thuộc nhóm quyền (gián tiếp 2 lớp)
                                nguoidung: {
                                    include: {
                                        // 5) Chức vụ người dùng
                                        chucvu: true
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
        return this.prisma.chucnang.findMany({
            include: {
                // 1. Liên kết trực tiếp → Trang Web
                trangweb: true,

                // 2. Liên kết trực tiếp → Chi tiết nhóm quyền
                chitietnhomquyen: {
                    include: {
                        // 3. Liên kết gián tiếp → Nhóm quyền
                        nhomquyen: true,

                        // 4. Liên kết gián tiếp → Người dùng trong chi tiết nhóm quyền
                        nguoidung: {
                            include: {
                                // 5. Liên kết gián tiếp → Chức vụ người dùng
                                chucvu: true
                            }
                        },

                        // 6. Liên kết gián tiếp → Trang web (qua mã trang)
                        trangweb: true
                    }
                }
            }
        });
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
                // 1) Liên kết trực tiếp → Chi tiết nhóm quyền
                chitietnhomquyen: {
                    include: {
                        // 2) Liên kết gián tiếp → Chức năng
                        chucnang: true,


                        // 3) Liên kết gián tiếp → Trang web
                        trangweb: true,

                        // 4) Liên kết gián tiếp → Người dùng
                        nguoidung: {
                            include: {
                                // 5) Liên kết gián tiếp → Chức vụ người dùng
                                chucvu: true
                            }
                        }
                    }
                }
            }
        });
    }

    // quản lý chi tiết nhóm quyền 
    addChiTietNhomQuyen(data: any) {
        return this.prisma.chitietnhomquyen.create({ data });
    }

    updateChiTietNhomQuyen(machucnang: string, manguoidung: string, manhomquyen: string, matrang: string) {
        return this.prisma.chitietnhomquyen.update({
            where: {
                manguoidung_manhomquyen_machucnang_matrang: { machucnang, manguoidung, manhomquyen, matrang }
            }, data: { machucnang, manguoidung, manhomquyen, matrang }
        });
    }

    deleteChiTietNhomQuyen(machucnang: string, manguoidung: string, manhomquyen: string, matrang: string) {
        return this.prisma.chitietnhomquyen.delete({
            where:
                { manguoidung_manhomquyen_machucnang_matrang: { machucnang, manguoidung, manhomquyen, matrang } }
        });
    }
    async getFullChiTietNhomQuyen() {
        return this.prisma.chitietnhomquyen.findMany({
            include: {
                // 1) Người dùng
                nguoidung: {
                    include: {
                        chucvu: true
                    }
                },

                // 2) Nhóm quyền
                nhomquyen: true,

                // 3) Chức năng
                chucnang: true,

                // 4) Trang web
                trangweb: true
            }
        });
    }
}
