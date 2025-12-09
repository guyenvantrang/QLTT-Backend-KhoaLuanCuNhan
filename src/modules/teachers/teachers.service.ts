import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateTeacherDto } from './dto/create-teachers.dto';
import { UpdateTeacherDto } from './dto/update-teachers.dto';
import { PaginationTeacherDto } from './dto/pagination-teachers.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class TeacherService {
  constructor(private readonly prisma: PrismaClient, private readonly jwtService: JwtService) { }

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


  async doimatkhau(matkhaumoi: string, matkhaucu: string, magiangvien: string) {
    try {
      // 1. Lấy sinh viên theo mã (không so sánh mật khẩu trực tiếp)
      const sv = await this.prisma.giangvien.findFirst({ where: { magiangvien } });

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
      await this.prisma.giangvien.update({
        where: { magiangvien },
        data: { matkhau: matkhauHash }
      });

      return { result: "ok", message: "Đổi mật khẩu thành công" };

    } catch (error) {
      console.error("Lỗi đổi mật khẩu:", error);
      return { result: "error", message: "Lỗi server" };
    }
  }
  async capnhatthongtingiangvien(
    magiangvien: string,
    email: string,
    sdt: string,
  ) {
    try {
      // 1. Kiểm tra sinh viên tồn tại
      const sv = await this.prisma.giangvien.findFirst({ where: { magiangvien } });
      if (!sv) {
        return { result: "no", message: "Không tìm thấy sinh viên" };
      }

      // 2. Kiểm tra email hoặc sdt có bị trùng với sinh viên khác không
      const existing = await this.prisma.giangvien.findFirst({
        where: {
          OR: [
            { email },
            { sdt }
          ],
          NOT: { magiangvien } // bỏ qua sinh viên hiện tại
        }
      });

      if (existing) {
        return { result: "no", message: "Email hoặc số điện thoại đã tồn tại" };
      }

      // 3. Cập nhật thông tin
      const updatedSV = await this.prisma.giangvien.update({
        where: { magiangvien },
        data: { email, sdt }
      });

      return { result: "ok", ketqua: updatedSV };

    } catch (error) {
      console.error("Lỗi cập nhật thông tin sinh viên:", error);
      return { result: "error", message: "Đã xảy ra lỗi, vui lòng thử lại" };
    }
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
      return { success: false, message: 'Email hoặc số điện thoại đã tồn tại' };
    }
    data.magiangvien = await this.generateGiaoVien();
    data.matkhau = await bcrypt.hash("123@huit", 10);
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
    return this.prisma.giangvien.findMany({ where: { trangthai: '1' }, include: { dangkythuctap: { include: { sinhvien: true, congtythuctap: true } }, gioithieucongty: { include: { congtythuctap: true } } } })
  }

  async doigiangvien(magiangvienmoi: string, madot: string, masv: string) {
    return await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot, masv } }, data: { magiangvien: magiangvienmoi } })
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

  async giangviendangnhap(magiangvien: string, matkhau: string) {
    // 1. Tìm giảng viên theo mã
    const gv = await this.prisma.giangvien.findFirst({
      where: { magiangvien }
    });

    // Không tồn tại
    if (!gv) {
      return { result: 'no', message: 'Sai tài khoản hoặc mật khẩu' };
    }

    // 2. So sánh mật khẩu
    const check = await bcrypt.compare(matkhau, gv.matkhau);
    if (!check) {
      return { result: 'no', message: 'Sai tài khoản hoặc mật khẩu' };
    }

    // 3. Tạo payload JWT
    const payload = {
      magv: gv.magiangvien,
      role: "teacher"
    };

    // 4. Tạo token
    const token = this.jwtService.sign(payload);

    // 5. Trả về thông tin giống format của sinh viên
    return {
      result: 'oke',
      token,
      user: {
        magiangvien: gv.magiangvien,
        hoten: gv.tengiangvien,
        email: gv.email
      }
    };
  }


  async nhanhinhanh(magiangvien: string, file: Express.Multer.File) {
    try {
      if (!file) {
        return { result: "no", message: "Không nhận được hình ảnh" };
      }

      // Tạo tên file mới
      const ext = path.extname(file.originalname);
      const newFileName = `${magiangvien}_${Date.now()}${ext}`;

      // Đường dẫn thư mục lưu
      const uploadDir = path.join(process.cwd(), "public", "giangvien");

      // Nếu chưa có thư mục → tạo thư mục
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Đường dẫn lưu file cuối
      const savePath = path.join(uploadDir, newFileName);

      // Lưu file từ bộ nhớ tạm multer vào thư mục public
      fs.writeFileSync(savePath, file.buffer);

      // Lưu đường dẫn vào DB
      const linkAnh = `/giangvien/${newFileName}`;

      await this.prisma.giangvien.update({
        where: { magiangvien },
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
  async xoaAvatar(magiangvien: string) {
    // 1. Lấy thông tin sinh viên từ cột 'hinhanh'
    const sv = await this.prisma.giangvien.findUnique({
      where: { magiangvien },
      select: { hinhanh: true }, // ✅ Đúng cột
    });

    if (!sv) {
      throw new Error("Không tìm thấy sinh viên.");
    }

    // Nếu không có ảnh thì báo thành công luôn
    if (!sv.hinhanh) {
      return {
        result: "oke",
        message: "Giảng viên chưa có ảnh để xóa.",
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
    await this.prisma.giangvien.update({
      where: { magiangvien },
      data: { hinhanh: null }, // ✅ Sửa thành 'hinhanh' thay vì 'avatar'
    });

    return {
      result: "oke",
      message: "Xóa ảnh thành công.",
    };
  }
  async layHinhanh(magiangvien: string) {
    try {
      // Lấy thông tin sinh viên
      const sv = await this.prisma.giangvien.findUnique({
        where: { magiangvien },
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
}
