import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CompanyService } from "./../company/companys.service"

@Injectable()
export class CompanyIntroductionService {
  constructor(private readonly prisma: PrismaClient, private readonly CompanyService: CompanyService,) { }
  async generateRecommondation(): Promise<string> {
    const prefix = 'DXCT';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.gioithieucongty.findMany({
      where: { madexuat: { startsWith: prefix } },
      select: { madexuat: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.madexuat.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  async getAll(page: number, limit: number) { // Lấy tất cả
    const skip = (page - 1) * limit;
    const totalCount = await this.prisma.gioithieucongty.count();
    const totalPages = Math.ceil(totalCount / limit);
    const dulieu = await this.prisma.gioithieucongty.findMany({ orderBy: { ngaydexuat: 'desc' }, skip, take: limit, });
    return { dulieu, totalPages }
  }

  getById(madexuat: string) { // Lấy theo mã đợt
    return this.prisma.gioithieucongty.findUnique({
      where: { madexuat },
    });
  }
  getByIdAndName(madexuat?: string, macongty?: string, magiangvien?: string) {
    return this.prisma.gioithieucongty.findMany({
      where: {
        ...(macongty && { macongty: { equals: macongty } }), // lọc theo mã nếu có
        ...(madexuat && { madexuat: { contains: madexuat, mode: "insensitive" } }), // tìm tương đối
        ...(magiangvien && { magiangvien: { contains: magiangvien, mode: "insensitive" } }), // tìm tương đối
      },
    });
  }
  getByStatus(trangthai?: string) {
    return this.prisma.gioithieucongty.findMany({
      where: {
        ...(trangthai !== undefined && { trangthai: { equals: trangthai } }), // lọc theo trạng thái
      },
    });
  }
  async CompanyRecommendation(GTCT: any, CTTT: any) {
    // Kiểm tra công ty đã tồn tại theo masothue chưa
    const congty = await this.prisma.congtythuctap.findMany({
      where: { masothue: CTTT.masothue },
    });

    if (congty.length > 0) {
      return { flag: 'exists' };
    } else {
      GTCT.madexuat = await this.generateRecommondation();
      const newCompany = await this.CompanyService.create(CTTT);
      // Tạo bản ghi giới thiệu công ty
      const today = new Date().toISOString();
      const newGTCT = await this.prisma.gioithieucongty.create({
        data: {
          madexuat: GTCT.madexuat,
          magiangvien: GTCT.magiangvien,
          macongty: newCompany.macongty,
          trangthai: '0',
          ngaydexuat: today,
          mota: GTCT.mota,
          
        },
      });
      return { result: 'oke' }
    }
  }
  // Xóa đăng ký
  async deleteCompanyIntrucduction(madexuat_: string) {

    // Lấy đăng ký giới thiệu công ty
    const registration = await this.prisma.gioithieucongty.findUnique({
      where: { madexuat: madexuat_ },
    });

    if (!registration) {
      return { flag: 'not_found', data: madexuat_, message: 'Registration not found' };
    }

    // Lấy thông tin công ty tương ứng
    const company = await this.prisma.congtythuctap.findUnique({
      where: { macongty: registration.macongty },
    });

    if (!company) {
      return { flag: 'not_found_company', message: 'Company not found' };
    }

    // Đã duyệt
    if (company.phanloai === '2') {
      return { flag: 'not-change', message: 'Không thể xóa vì đã được duyệt' };
    }

    // Chưa duyệt (loại 1) → xóa cả 2
    if (company.phanloai === '1') {
      await this.prisma.$transaction([
        this.prisma.gioithieucongty.delete({ where: { madexuat: registration.madexuat } }),
        this.prisma.congtythuctap.delete({ where: { macongty: registration.macongty } }),
      ]);

      return { flag: 'oke', message: 'Đã xóa thành công' };
    }

    // Trường hợp loại khác
    return {
      flag: 'invalid_type',
      message: `Không thể xóa với loại công ty (${company.phanloai})`,
    };
  }
  // 1. Chỉnh sửa thông tin công ty hiện tại
  // =========================
  async UpdateCompany(madexuat: string, companyData: any) {
    const registration = await this.prisma.gioithieucongty.findUnique({
      where: { madexuat: madexuat },
    });
    if (!registration) {
      return { flag: 'not-exists' }
    }
    const macompany = await this.prisma.congtythuctap.findUnique({
      where: { macongty: registration?.macongty },
    });
    if (macompany?.phanloai === '2') {
      return { flag: 'not-change', message: 'Công ty đã được duyệt' }
    }
    // Cập nhật thông tin công ty hiện tại
    await this.CompanyService.update(registration.macongty, companyData);

    return { flag: 'success', message: 'Company information updated', macongty: registration.macongty };
  }
  async xacthucthanhcong(madexuat: string, magiangvien: string, macongty: string) {
    const timkiem = await this.prisma.gioithieucongty.findFirst({ where: { macongty, madexuat, magiangvien } });
    if (!timkiem) {
      return { result: "no" }
    }
    await this.prisma.gioithieucongty.update({ where: { madexuat, macongty, magiangvien }, data: { trangthai: "1" } });
    await this.prisma.congtythuctap.update({ where: { macongty }, data: { phanloai: "1", hoatdong: "1" } })
    return { result: "oke" }
  }

  async xacthuckhongthanhcong(madexuat: string, magiangvien: string, macongty: string) {
    const timkiem = await this.prisma.gioithieucongty.findFirst({ where: { macongty, madexuat, magiangvien } });
    if (!timkiem) {
      return { result: "no" }
    }
    await this.prisma.gioithieucongty.update({ where: { madexuat, macongty, magiangvien }, data: { trangthai: "2" } });
    await this.prisma.congtythuctap.update({ where: { macongty }, data: { phanloai: "2", hoatdong: "0" } })
    return { result: "oke" }
  }

  async thongso(magiangvien: string) {
    const tonglangioithieu = await this.prisma.gioithieucongty.count({ where: { magiangvien } });
    const tonglangioithieuthanhcong = await this.prisma.gioithieucongty.count({ where: { magiangvien, trangthai: '1' } });

    return { tonglangioithieu, tonglangioithieuthanhcong }
  }

}
