import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationStudentDto } from './dto/pagination-student.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import * as fs from 'fs';
import * as path from 'path';
@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaClient, private readonly jwtService: JwtService) { }
  // <=== Support functions ========================================================================>

  // <=== main functions ========================================================================>
  async getAll(page: number, limit: number) { // Lấy tất cả
    const skip = (page - 1) * limit;
    const totalCount = await this.prisma.sinhvien.count();
    const totalPages = Math.ceil(totalCount / limit);
    const dulieu = await this.prisma.sinhvien.findMany({ orderBy: { masv: 'desc' }, skip, take: limit, });
    return { dulieu, totalPages }
  }

  getById(masv: string) {
    return this.prisma.sinhvien.findUnique({
      where: { masv }, include: { dangkythuctap: { include: { giangvienchamdiem: true, giangvien: true, congtychamchiem: true , tailieubaocao:true } } },
    });
  }

  async doimatkhau(matkhaumoi: string, matkhaucu: string, masv: string) {
    try {
      // 1. Lấy sinh viên theo mã (không so sánh mật khẩu trực tiếp)
      const sv = await this.prisma.sinhvien.findFirst({ where: { masv } });

      if (!sv) {
        return { result: "no", message: "Không tìm thấy sinh viên" };
      }

      // 2. So sánh mật khẩu cũ với hash trong DB
      const dungMatKhau = await bcrypt.compare(matkhaucu, sv.matkhau);
      if (!dungMatKhau) {
        return { result: "no", message: "Mật khẩu cũ không đúng" };
      }

      // 3. Hash mật khẩu mới
      const matkhauHash = await bcrypt.hash(matkhaumoi, 10);

      // 4. Cập nhật mật khẩu mới
      await this.prisma.sinhvien.update({
        where: { masv },
        data: { matkhau: matkhauHash }
      });

      return { result: "ok", message: "Đổi mật khẩu thành công" };

    } catch (error) {
      console.error("Lỗi đổi mật khẩu:", error);
      return { result: "error", message: "Lỗi server" };
    }
  }
  async capnhatthongtinsinhvien(
    masv: string,
    email: string,
    sdt: string,
    diachi: string,
    chuyennganh: string,
    lat: number,
    long: number
  ) {
    try {
      // 1. Kiểm tra sinh viên tồn tại
      const sv = await this.prisma.sinhvien.findFirst({ where: { masv } });
      if (!sv) {
        return { result: "no", message: "Không tìm thấy sinh viên" };
      }

      // 2. Kiểm tra email hoặc sdt có bị trùng với sinh viên khác không
      const existing = await this.prisma.sinhvien.findFirst({
        where: {
          OR: [
            { email },
            { sdt }
          ],
          NOT: { masv } // bỏ qua sinh viên hiện tại
        }
      });

      if (existing) {
        return { result: "no", message: "Email hoặc số điện thoại đã tồn tại" };
      }

      // 3. Cập nhật thông tin
      const updatedSV = await this.prisma.sinhvien.update({
        where: { masv },
        data: { email, sdt, diachi, chuyennganh, lat, long }
      });

      return { result: "ok", ketqua: updatedSV };

    } catch (error) {
      console.error("Lỗi cập nhật thông tin sinh viên:", error);
      return { result: "error", message: "Đã xảy ra lỗi, vui lòng thử lại" };
    }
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
    const sv = await this.prisma.sinhvien.findFirst({ where: { masv } });

    if (!sv) return { result: 'no', message: 'Sai tài khoản hoặc mật khẩu' };

    const check = await bcrypt.compare(matkhau, sv.matkhau);
    if (!check) return { result: 'no', message: 'Sai tài khoản hoặc mật khẩu' };

    const payload = {
      masv: sv.masv,
      role: "student",
    };

    const token = this.jwtService.sign(payload);

    return {
      result: 'oke',
      token,
      user: {
        masv: sv.masv,
        hoten: sv.hoten,
        email: sv.email
      }
    };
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



  async create(data: any) {
    // 1. Tạo mật khẩu mặc định
    const matkhauGoc = data.masv + '@123';

    // 2. Hash mật khẩu
    const matkhauHash = await bcrypt.hash(matkhauGoc, 10);

    // 3. Gán mật khẩu hash vào data
    data.matkhau = matkhauHash;

    // 4. Tạo sinh viên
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
            madot: madot,
            macongty: { not: null },
            magiangvien: null,
          },

        },
      },
      include: { dangkythuctap: true }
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



  async nhanhinhanh(masv: string, file: Express.Multer.File) {
    try {
      if (!file) {
        return { result: "no", message: "Không nhận được hình ảnh" };
      }

      // Tạo tên file mới
      const ext = path.extname(file.originalname);
      const newFileName = `${masv}_${Date.now()}${ext}`;

      // Đường dẫn thư mục lưu
      const uploadDir = path.join(process.cwd(), "public", "sinhvien");

      // Nếu chưa có thư mục → tạo thư mục
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Đường dẫn lưu file cuối
      const savePath = path.join(uploadDir, newFileName);

      // Lưu file từ bộ nhớ tạm multer vào thư mục public
      fs.writeFileSync(savePath, file.buffer);

      // Lưu đường dẫn vào DB
      const linkAnh = `/sinhvien/${newFileName}`;

      await this.prisma.sinhvien.update({
        where: { masv },
        data: { hinhanh: linkAnh }
      });

      return {
        result: "ok",
        message: "Tải ảnh thành công",
        link: linkAnh,
      };

    } catch (error) {
      console.error("Lỗi upload ảnh:", error);
      return { result: "error", message: "Lỗi server khi tải ảnh" };
    }
  }
  async xoaAvatar(masv: string) {
    // 1. Lấy thông tin sinh viên từ cột 'hinhanh'
    const sv = await this.prisma.sinhvien.findUnique({
      where: { masv },
      select: { hinhanh: true }, // ✅ Đúng cột
    });

    if (!sv) {
      throw new Error("Không tìm thấy sinh viên.");
    }

    // Nếu không có ảnh thì báo thành công luôn
    if (!sv.hinhanh) {
      return {
        result: "oke",
        message: "Sinh viên chưa có ảnh để xóa.",
      };
    }

    // 2. Xử lý đường dẫn xóa file vật lý
    // sv.hinhanh đang có dạng "/sinhvien/tenfile.jpg"
    // Ta cần đường dẫn tuyệt đối: root/public/sinhvien/tenfile.jpg
    const filePath = path.join(process.cwd(), "public", sv.hinhanh); // ✅ Sửa lại đường dẫn khớp với hàm upload

    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath); // Xóa file
      }
    } catch (err) {
      console.error("Lỗi khi xóa file vật lý:", err);
      // Vẫn tiếp tục để xóa trong DB
    }

    // 3. Cập nhật DB: set 'hinhanh' = null
    await this.prisma.sinhvien.update({
      where: { masv },
      data: { hinhanh: null }, // ✅ Sửa thành 'hinhanh' thay vì 'avatar'
    });

    return {
      result: "oke",
      message: "Xóa ảnh thành công.",
    };
  }
  async layHinhanh(masv: string) {
    try {
      // Lấy thông tin sinh viên
      const sv = await this.prisma.sinhvien.findUnique({
        where: { masv },
        select: { hinhanh: true }
      });

      // Không có sinh viên
      if (!sv) {
        return { result: "no", message: "Không tìm thấy sinh viên" };
      }

      // Chưa có ảnh
      if (!sv.hinhanh) {
        return { result: "no", message: "Sinh viên chưa có hình" };
      }

      // Đường dẫn file tuyệt đối trong server
      const filePath = path.join(process.cwd(), "public", sv.hinhanh);

      // Kiểm tra file có tồn tại không
      if (!fs.existsSync(filePath)) {
        return { result: "no", message: "File hình không tồn tại trên server" };
      }

      return {
        result: "ok",
        hinhanh: sv.hinhanh
      };

    } catch (error) {
      console.error("Lỗi lấy hình:", error);
      return { result: "error", message: "Lỗi server" };
    }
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
