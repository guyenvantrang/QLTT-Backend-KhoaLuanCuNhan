import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateBatchDto } from "./dto/update-batch.dto"
import { FilterBatchDto } from './dto/filters-batch.dto';

@Injectable()
export class BatchsInternshipService {
  constructor(private readonly prisma: PrismaClient) { }
  // <=== Support functions ========================================================================>
  async generateMaDot() {
    const last = await this.prisma.dotthuctap.findFirst({
      orderBy: { madot: 'desc' },
    });

    if (!last) return 'DTT001';

    const number = parseInt(last.madot.slice(3)) + 1; // lấy số phía sau
    return 'DTT' + number.toString().padStart(3, '0');
  }
  // <=== Main functions ===========================================================================>
  async getAll(page: number, limit: number) { // Lấy tất cả
    const skip = (page - 1) * limit;
    const totalCount = await this.prisma.dotthuctap.count();
    const totalPages = Math.ceil(totalCount / limit);
    const dulieu = await this.prisma.dotthuctap.findMany({ orderBy: { ngaylap: 'desc' }, skip, take: limit, });
    return { dulieu, totalPages }
  }
  async thongke(madot: string) {
    const tongsosinhviendangky = await this.prisma.dangkythuctap.count({
      where: { madot },
    });

    const tongsinhviendacocongty = await this.prisma.dangkythuctap.count({
      where: { madot, macongty: { not: null } },
    });

    const tongsinhvienchuacongty = await this.prisma.dangkythuctap.count({
      where: { madot, macongty: null },
    });

    const tongtinnhanchuadoc = await this.prisma.tinhtrangphongvan.count({
      where: { madot, huonggiaiquyet: null },
    });

    const tongphongvandau = await this.prisma.chitietdotphanbo.count({
      where: { madot, ketquapv: '1' },
    });

    const rotTheoSinhVien = await this.prisma.chitietdotphanbo.groupBy({
      by: ['masv'],
      where: { madot, ketquapv: '0' },
      _count: { _all: true },
    });

    const tongSinhVienRot = rotTheoSinhVien.length; // số sinh viên rớt
    const tongLanRot = rotTheoSinhVien.reduce((acc, cur) => acc + cur._count._all, 0); // tổng lần rớt

    const chuacoketqua = await this.prisma.chitietdotphanbo.count({
      where: { madot, ketquapv: '2' },
    });

    return {
      tongsosinhviendangky,
      tongsinhviendacocongty,
      tongsinhvienchuacongty,
      tongtinnhanchuadoc,
      tongphongvandau,
      tongSinhVienRot,
      tongLanRot,
      chuacoketqua,
    };
  }

  getById(madot: string) {
    return this.prisma.dotthuctap.findUnique({
      where: { madot } , include:{dangkythuctap:{include:{congtythuctap:true,congtychamchiem :true , giangvienchamdiem:true ,giangvien:true , sinhvien:true  }}},
    });
  }
  getByIdAndName(madot?: string, tendot?: string) {
    return this.prisma.dotthuctap.findMany({
      where: {
        ...(madot && { madot: { equals: madot } }), // lọc theo mã nếu có
        ...(tendot && { tendot: { contains: tendot, mode: "insensitive" } }), // tìm tương đối
      },
    });
  }
  getByStatus(trangthai?: number) {
    return this.prisma.dotthuctap.findMany({
      where: {
        ...(trangthai !== undefined && { trangthai: { equals: trangthai } }), // lọc theo trạng thái
      },
    });
  }

  async create(data: any) {
    data.madot = await this.generateMaDot();

    return this.prisma.dotthuctap.create({
      data,
    });
  }


  async update(madot: string, data: UpdateBatchDto) {
    return this.prisma.dotthuctap.update({
      where: { madot },
      data,
    });
  }

  remove(madot: string) {   // Xóa đợt thực tập
    return this.prisma.dotthuctap.delete({
      where: { madot },
    });
  }
  // <=== Search by name or id of batchs ===========================================================================>
  searchByCodeOrName(keyword: string) {   // ✅ SEARCH: tìm theo mã hoặc tên đợt
    return this.prisma.dotthuctap.findMany({
      where: {
        OR: [
          {
            madot: {
              contains: keyword,
              mode: 'insensitive',
            },
          },
          {
            tendot: {
              contains: keyword,
              mode: 'insensitive',
            },
          },
        ],
      },
    });
  }

  async layCacDotTrongNamHienTai() {
    const now = new Date();
    const year = now.getFullYear();

    const startDate = new Date(year, 0, 1); // 1/1 của năm hiện tại
    const endDate = new Date(year + 1, 0, 1); // 1/1 của năm tiếp theo

    // Lấy danh sách đợt + đăng ký thực tập
    const dots = await this.prisma.dotthuctap.findMany({
      where: {
        ngaylap: {
          gte: startDate,
          lt: endDate,
        },
        trangthai: 0
      },
      include: {
        dangkythuctap: true, // include tất cả đăng ký thực tập cho từng đợt
      }
    });

    // Thêm số lượng sinh viên đăng ký cho mỗi đợt
    const result = dots.map(dot => ({
      ...dot,
      soLuongSinhVien: dot.dangkythuctap.length
    }));

    return result;
  }




  // <=== Relative filtering with attributes  ===========================================================================>
  async filter(dto: FilterBatchDto) {
    return this.prisma.dotthuctap.findMany({
      where: {
        ngaylap: dto.ngaylap
          ? {
            gte: new Date(dto.ngaylap),
            lt: new Date(new Date(dto.ngaylap).setDate(new Date(dto.ngaylap).getDate() + 1)),
          }
          : undefined,

        thoigiantrienkhai: dto.thoigiantrienkhai
          ? { gte: new Date(dto.thoigiantrienkhai) }
          : undefined,

        thoigianketthuc: dto.thoigianketthuc
          ? { lte: new Date(dto.thoigianketthuc) }
          : undefined,

        soluongdangky: dto.soluongdangky
          ? { gte: Number(dto.soluongdangky) }
          : undefined,

        trangthai: dto.trangthai != null
          ? Number(dto.trangthai)
          : undefined,

        ghitru: dto.ghitru
          ? {
            contains: dto.ghitru,
            mode: 'insensitive',
          }
          : undefined,
      },
      orderBy: {
        ngaylap: 'desc',
      },
    });
  }
}
