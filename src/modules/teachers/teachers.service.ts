import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateTeacherDto } from './dto/create-teachers.dto';
import { UpdateTeacherDto } from './dto/update-teachers.dto';
import { PaginationTeacherDto } from './dto/pagination-teachers.dto';

@Injectable()
export class TeacherService {
  constructor(private readonly prisma: PrismaClient) { }

  // <=== Support functions ========================================================================>
  async generateGiaoVien(): Promise<string> {
    const prefix = 'GV';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.giangvien.findMany({
      where: { magiangvien: { startsWith: prefix } },
      select: { magiangvien: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.magiangvien.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  // <=== main functions ========================================================================>
  getAll() {   // Get all teachers
    return this.prisma.giangvien.findMany();
  }

  getById(magiangvien: string) {   // Get by teacher ID
    return this.prisma.giangvien.findUnique({
      where: { magiangvien },
    });
  }

  async create(data: any) {
    // Kiểm tra email và số điện thoại đã tồn tại chưa
    const existingGV = await this.prisma.giangvien.findFirst({
      where: {
        OR: [
          { email: data.email },
          { sdt: data.sdt },
        ],
      },
    });

    if (existingGV) {
      // Nếu tồn tại, trả về flag hoặc lỗi
      return { success: false, message: 'Email hoặc số điện thoại đã tồn tại' };
    }

    // Sinh mã giảng viên mới
    data.magiangvien = await this.generateGiaoVien();

    // Tạo giảng viên mới
    const newGV = await this.prisma.giangvien.create({
      data,
    });

    return { success: true, data: newGV };
  }


  update(magiangvien: string, dto: UpdateTeacherDto) {  // Update teacher
    return this.prisma.giangvien.update({
      where: { magiangvien },
      data: dto,
    });
  }

  async remove(magiangvien: string) {
    // 1️⃣ Kiểm tra giảng viên có tồn tại không
    const gv = await this.prisma.giangvien.findUnique({
      where: { magiangvien },
    });
    if (!gv) {
      throw new Error("Giảng viên không tồn tại");
    }

    // 2️⃣ Kiểm tra xem giảng viên có liên quan đến phân bổ không
    const phanBo = await this.prisma.dangkythuctap.findFirst({
      where: { magiangvien },
    });
    if (phanBo) {
      throw new Error("Không thể xóa giảng viên vì đã tham gia phân bổ");
    }

    // 3️⃣ Kiểm tra xem giảng viên có liên quan đến giới thiệu công ty không
    const gioiThieu = await this.prisma.gioithieucongty.findFirst({
      where: { magiangvien },
    });
    if (gioiThieu) {
      throw new Error("Không thể xóa giảng viên vì đã tham gia giới thiệu công ty");
    }

    // 4️⃣ Nếu không có ràng buộc nào, xóa giảng viên
    return this.prisma.giangvien.delete({
      where: { magiangvien },
    });
  }

  // <=== Search functions ========================================================================>
  search(keyword: string) { // Search by code or name
    return this.prisma.giangvien.findMany({
      where: {
        OR: [
          { magiangvien: { contains: keyword, mode: 'insensitive' } },
          { tengiangvien: { contains: keyword, mode: 'insensitive' } },
          { email: { contains: keyword, mode: 'insensitive' } },
          { sdt: { contains: keyword, mode: 'insensitive' } },
        ],
      },
    });
  }

  // <=== paginate functions ========================================================================>
  async countPages(limit: number) {
    return this.prisma.giangvien.count().then(totalRecords => {
      if (totalRecords === 0) {
        return 0;
      }
      const totalPages = Math.ceil(totalRecords / limit);
      return totalPages;
    });
  }

  paginate(dto: PaginationTeacherDto) { // Pagination
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 10;
    const skip = (page - 1) * limit;
    const take = dto.limit;

    return this.prisma.giangvien.findMany({
      skip,
      take,
      orderBy: { tengiangvien: 'asc' },
    });
  }


  laygiangviendephanbo() {
    return this.prisma.giangvien.findMany({ where: { trangthai: '1' },include:{gioithieucongty:{include :{congtythuctap:true}}} })
  }



  async getLecturerDetails(magiangvien: string) {
    return this.prisma.giangvien.findUnique({
      where: { magiangvien },
      include: {
        dangkythuctap: {
          include: {
            sinhvien: true,
            congtythuctap: true,
            baocaotiendo: {
              include: { chitietbaocao: true }
            },
            phanhoi: {
              include: { chitietphanhoi: true }
            },
            giangvienchamdiem: true,
            tailieubaocao: true,
            congtychamchiem: true,
            chitietdotphanbo: {
              include: {
                tinhtrangphongvan: true,
              }
            }
          }
        },

        gioithieucongty: {
          include: {
            congtythuctap: true
          }
        }
      }
    });
  }
  async sinhviendangnhap(magiangvien: string, matkhau: string) {
    try {
      // 1. Kiểm tra tham số
      if (!magiangvien || !matkhau) {
        console.log("Tham số đăng nhập chưa đầy đủ:", { magiangvien, matkhau });
        return { result: 'no', message: 'Vui lòng nhập đầy đủ tài khoản và mật khẩu' };
      }

      console.log("Đang kiểm tra đăng nhập sinh viên:", { magiangvien, matkhau: '******' });

      // 2. Tìm sinh viên theo masv + matkhau
      const timkiem = await this.prisma.giangvien.findFirst({
        where: { magiangvien, matkhau }
      });

      // 3. Không tìm thấy hoặc sai mật khẩu
      if (!timkiem) {
        console.log("Không tìm thấy sinh viên hoặc sai mật khẩu:", { magiangvien });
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


}
