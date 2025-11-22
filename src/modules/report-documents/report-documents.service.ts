import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { promises as fs } from 'fs';
import path, { join } from 'path';
import { unlink } from 'node:fs/promises';


import { CreateThongBaoDto, UpdateThongBaoDto } from './dto/thongbao.dto';

@Injectable()
export class ReportDocumentsService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'TLBC';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.tailieubaocao.findMany({
      where: { matailieu: { startsWith: prefix } },
      select: { matailieu: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.matailieu.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }

  async generateTB(): Promise<string> {
    const prefix = 'MTB';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.thongbao.findMany({
      where: { mathongbao: { startsWith: prefix } },
      select: { mathongbao: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.mathongbao.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }



  async removeFile(filePath: string) {
    const fullPath = join(process.cwd(), filePath);
    try {
      await fs.unlink(fullPath);
      return { result: 'oke' };
    } catch (err) {
      console.warn('Không xóa được file:', fullPath, err);
      return { result: 'fail' };
    }
  }
  getAll() {
    return this.prisma.tailieubaocao.findMany();
  }

  getById(matailieu: string) {
    return this.prisma.tailieubaocao.findUnique({
      where: { matailieu },
    });
  }

  // CREATE new company
  async createauto(hanbaocao: Date) {
    const macongty = await this.generateCongTy();
    return this.prisma.tailieubaocao.create({
      data: { matailieu: macongty, hanbaocao }
    });
  }

  // UPDATE company
  update(matailieu: string, hanbaocao: Date) {
    return this.prisma.tailieubaocao.update({
      where: { matailieu },
      data: { hanbaocao }
    });
  }

  // DELETE company
  async removeFileRecord(matailieu: string) {
    const record = await this.prisma.tailieubaocao.findUnique({
      where: { matailieu },
      select: { fileminhchung: true }
    });

    if (record?.fileminhchung) {
      await this.removeFile(record.fileminhchung);
    }

    return this.prisma.tailieubaocao.update({
      where: { matailieu },
      data: { fileminhchung: null },
    });
  }




  async SubmitReport(matailieu: string, file?: Express.Multer.File,) {

    const record = await this.prisma.tailieubaocao.findUnique({
      where: {
        matailieu
      }
    });

    if (!record) {
      return {
        result: "not-exist", message: "Bản ghi không tồn tại"
      };
    }

    const filePath = file ? `/public/report-files/${file.filename}` : undefined;

    const updated = await this.prisma.tailieubaocao.update({
      where: {
        matailieu
      },
      data: { fileminhchung: filePath }
    });

    return { result: "oke", message: "Cập nhật thành công" };
  }










async deleteThongBao(mathongbao: string) {
    // Lấy thông báo trước để biết đường dẫn file
    const thongbao = await this.prisma.thongbao.findUnique({
      where: { mathongbao },
    });

    if (!thongbao) {
      throw new NotFoundException(`Không tìm thấy thông báo ${mathongbao}`);
    }

    // Xóa file lưu trữ nếu có
    const filesToDelete = [
      thongbao.duongdanfiletailieu,
      thongbao.duongdanfilecongvan,
    ];

    for (const file of filesToDelete) {
      if (file) {
        const filePath = join(process.cwd(), 'public', 'thongbao', file);
        try {
          await unlink(filePath);
        } catch (err) {
          console.warn(`Không thể xóa file ${filePath}:`, err.message);
        }
      }
    }

    // Xóa thông báo trong database
    await this.prisma.thongbao.delete({
      where: { mathongbao },
    });

    return { message: `Thông báo ${mathongbao} đã được xóa` };
  }

  async create_(
    filetailieu?: Express.Multer.File,
    filecongvan?: Express.Multer.File,
    data?: any,
  ) {
    // Lưu tên file vào DB (đã được Multer lưu trong /public/thongbao)
    const tenFileTaiLieu = filetailieu ? filetailieu.filename : null;
    const tenFileCongVan = filecongvan ? filecongvan.filename : null;

    data.mathongbao = await this.generateTB();
    data.duongdanfiletailieu = tenFileTaiLieu;
    data.duongdanfilecongvan = tenFileCongVan;
    data.ngaytao = new Date();

    return this.prisma.thongbao.create({
      data,
    });
  }

  async laythongbao() {
    const data = await this.prisma.thongbao.findMany();
    console.log("DEBUG congtythuctap:", data);
    return data;
  }


async getThongBaoWithFileContent(mathongbao: string) {
    const tb = await this.prisma.thongbao.findUnique({ where: { mathongbao } });
    if (!tb) throw new NotFoundException('Không tìm thấy thông báo');

    const result: any = { ...tb };

    // Đọc file tài liệu
    if (tb.duongdanfiletailieu) {
      const filePath = join(process.cwd(), 'public', 'thongbao', tb.duongdanfiletailieu);
      const buffer = await fs.readFile(filePath);
      result.tailieuContent = buffer.toString('base64'); // Trả Base64
    }

    // Đọc file công văn
    if (tb.duongdanfilecongvan) {
      const filePath = join(process.cwd(), 'public', 'thongbao', tb.duongdanfilecongvan);
      const buffer = await fs.readFile(filePath);
      result.congvanContent = buffer.toString('base64');
    }

    return result;
  }
  async update_(mathongbao: string, updateThongBaoDto: UpdateThongBaoDto) {
    return this.prisma.thongbao.update({
      where: { mathongbao },
      data: updateThongBaoDto,
    });
  }

  async remove_(mathongbao: string) {
    return this.prisma.thongbao.delete({ where: { mathongbao } });
  }


  async search(keyword: string) {
    return this.prisma.thongbao.findMany({
      where: {
        OR: [
          { tieude: { contains: keyword } },
          { noidung: { contains: keyword } },
        ],
      },
    });
  }

  async filterByNgay(ngaytao: string) {
    return this.prisma.thongbao.findMany({
      where: { ngaytao: { gte: new Date(ngaytao) } }, // Lọc từ ngày trở đi, điều chỉnh nếu cần
    });
  }
}
