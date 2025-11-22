import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationStudentDto } from './dto/pagination-student.dto';

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaClient) { }
  // <=== Support functions ========================================================================>

  // <=== main functions ========================================================================>
  async getAll(page: number, limit: number) { // Lấy tất cả
    const skip = (page - 1) * limit;
    const totalCount = await this.prisma.sinhvien.count();
    const totalPages = Math.ceil(totalCount / limit);
    const dulieu = await this.prisma.sinhvien.findMany({ orderBy: { masv: 'desc' }, skip, take: limit, });
    return { dulieu, totalPages }
  }

  getById(masv: string) {   // Get by ID
    return this.prisma.sinhvien.findUnique({
      where: { masv },
    });
  }

  laysinhviendephanbo(madot: string, madotphanbo: string) {
    return this.prisma.sinhvien.findMany({
      where: {
        dangkythuctap: {
          some: {
            madot,
            macongty: null,
            trangthai: {
              notIn: ['1', '4', '0', '2', '5'], // không lấy trạng thái = 5
            },
            // OR: [
            //   { trangthai: '3' },
            //   { trangthai: '0' }
            // ],
            chitietdotphanbo: {
              none: {
                madotphanbo: madotphanbo
              }
            }
          }
        }
      }
    });
  }


  laydanhsachsinhviennull(madot: string) {
    return this.prisma.dangkythuctap.findMany({
      where: {
        madot,
        OR: [
          { macongty: null },
          { trangthai: '0' }
        ]
      }
    });
  }

  async sinhviendangnhap(masv: string, matkhau: string) {
    try {
      // 1. Kiểm tra tham số
      if (!masv || !matkhau) {
        console.log("Tham số đăng nhập chưa đầy đủ:", { masv, matkhau });
        return { result: 'no', message: 'Vui lòng nhập đầy đủ tài khoản và mật khẩu' };
      }

      console.log("Đang kiểm tra đăng nhập sinh viên:", { masv, matkhau: '******' });

      // 2. Tìm sinh viên theo masv + matkhau
      const timkiem = await this.prisma.sinhvien.findFirst({
        where: { masv, matkhau }
      });

      // 3. Không tìm thấy hoặc sai mật khẩu
      if (!timkiem) {
        console.log("Không tìm thấy sinh viên hoặc sai mật khẩu:", { masv });
        return { result: 'no', message: 'Sai tài khoản hoặc mật khẩu' };
      }

      // 4. Thành công
      console.log("Đăng nhập thành công, thông tin sinh viên:", timkiem);

      return { result: 'oke', ketqua: timkiem };
    } catch (error) {
      // 5. Bắt lỗi bất ngờ
      console.error("Lỗi đăng nhập:", error);
      return { result: 'error', message: 'Đã xảy ra lỗi, vui lòng thử lại sau' };
    }
  }



  // 1. Tổng số sinh viên đăng ký → lấy danh sách
  async getTotalRegistered(madot: string) {
    return await this.prisma.dangkythuctap.findMany({
      where: { madot },
      orderBy: { masv: 'asc' },
    });
  }

  // 2. Tổng số sinh viên đã có công ty → lấy danh sách
  async getTotalWithCompany(madot: string) {
    return await this.prisma.dangkythuctap.findMany({
      where: { madot, macongty: { not: null } },
      orderBy: { masv: 'asc' },
    });
  }

  // 3. Tổng số sinh viên chưa có công ty → lấy danh sách
  async getTotalWithoutCompany(madot: string) {
    return await this.prisma.dangkythuctap.findMany({
      where: { madot, macongty: null },
      orderBy: { masv: 'asc' },
    });
  }

  // 4. Tổng tin nhắn chưa đọc → lấy danh sách
  async getUnreadMessages(madot: string) {
    return await this.prisma.tinhtrangphongvan.findMany({
      where: { madot, huonggiaiquyet: null },
      orderBy: { masv: 'asc' },
    });
  }

  // 5. Tổng phỏng vấn đầu → lấy danh sách
  async getInitialInterviews(madot: string) {
    return await this.prisma.chitietdotphanbo.findMany({
      where: { madot, ketquapv: '1' },
      orderBy: { masv: 'asc' },
    });
  }

  // 6. Tổng số sinh viên rớt và tổng lần rớt → trả danh sách chi tiết
  async getFailedStudents(madot: string) {
    const rotTheoSinhVien = await this.prisma.chitietdotphanbo.groupBy({
      by: ['masv'],
      where: { madot, ketquapv: '0' },
      _count: { _all: true },
    });

    return rotTheoSinhVien.map((item) => ({
      masv: item.masv,
      soLanRot: item._count._all,
    }));
  }

  // 7. Tổng số sinh viên chưa có kết quả → lấy danh sách
  async getNoResult(madot: string) {
    return await this.prisma.chitietdotphanbo.findMany({
      where: { madot, ketquapv: null },
      orderBy: { masv: 'asc' },
    });
  }



  create(data: any) {   // Create new student
    data.matkhau = data.masv + '@123'; // Tạo mật khẩu mặc định
    return this.prisma.sinhvien.create({ data });
  }


  update(masv: string, dto: UpdateStudentDto) {  // Update student
    return this.prisma.sinhvien.update({
      where: { masv },
      data: dto,
    });
  }

  remove(masv: string) { // Delete student
    return this.prisma.sinhvien.delete({
      where: { masv },
    });
  }
  // <=== Search functions ========================================================================>
  search(keyword: string) { // Search by code or name
    return this.prisma.sinhvien.findMany({
      where: {
        OR: [
          { masv: { contains: keyword, mode: 'insensitive' } },
          { hoten: { contains: keyword, mode: 'insensitive' } },
          { email: { contains: keyword, mode: 'insensitive' } },
          { sdt: { contains: keyword, mode: 'insensitive' } },
        ],
      },
    });
  }
  // <=== paginate functions ========================================================================>
  async countPages(limit: number) {
    return this.prisma.sinhvien.count().then(totalRecords => {
      if (totalRecords === 0) {
        return 0; // or return null if you prefer
      }
      const totalPages = Math.ceil(totalRecords / limit);
      return totalPages;
    });
  }


  paginate(dto: PaginationStudentDto) { // Pagination
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 10;
    const skip = (page - 1) * limit;
    const take = dto.limit;

    return this.prisma.sinhvien.findMany({
      skip,
      take,
      orderBy: { hoten: 'asc' },
    });
  }


  laysinhviendephanbogiangvien(madot: string) {
    return this.prisma.sinhvien.findMany({
      where: {
        dangkythuctap: {
          some: {
            madot: madot,      // lọc theo đợt phân bổ nếu cần
            macongty: { not: null }, // công ty không null
            magiangvien: null,       // giảng viên chưa gán
          },
        },
      },
    });
  }



  async generateCongTy(): Promise<string> {
    const prefix = 'MXD';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.xetduyetsinhvien.findMany({
      where: { maxd: { startsWith: prefix } },
      select: { maxd: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.maxd.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }

  async guiyeucau(data: any) {
    data.maxd = await this.generateCongTy();
    data.trangthai = "0"; // Thêm trạng thái mặc định
    return this.prisma.xetduyetsinhvien.create({ data });
  }

  laydanhsachxetduyet() {
    return this.prisma.xetduyetsinhvien.findMany({
      orderBy: {
        trangthai: 'asc', // '0' lên đầu, '1' xuống sau
      },
    });
  }

  loctheotrangthai(trangthai: string) {
    return this.prisma.xetduyetsinhvien.findMany({ where: { trangthai } });
  }

  async xetduyetdau(maxd: string, data: any) {
    data.matkhau = data.masv + '@123';
    await this.prisma.xetduyetsinhvien.update({ where: { maxd }, data: { thongbao: "Đã được xét duyệt , tài khoản của bạn là mã sinh viên và mật khẩu mã số sinh viên + @123", trangthai: '1' } })
    return this.prisma.sinhvien.create({ data });
  }

  xetduyettheoydinh(maxd: string, trangthai: string, thongbao: string) {
    return this.prisma.xetduyetsinhvien.update({ where: { maxd }, data: { maxd, trangthai, thongbao } })
  }






















  async laystatcalienquandensinhvien(masv: string) {
    return this.prisma.sinhvien.findUnique({
      where: { masv },
      include: {
        dangkythuctap: {
          include: {
            chitietdotphanbo: {
              include: {
                tinhtrangphongvan: true,
                congtythuctap: true
              }
            },
            congtythuctap: true,
            giangvien: true,
            baocaotiendo: {
              include: {
                chitietbaocao: true
              }
            },
            congtychamchiem: true,
            giangvienchamdiem: true,
            phanhoi: {
              include: {
                chitietphanhoi: true
              }
            },
            tailieubaocao: true,
            dotthuctap: true
          }
        }
      }
    });

  }
}
