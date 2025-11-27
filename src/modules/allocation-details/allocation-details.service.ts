import { Injectable, UploadedFile } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { InterviewStatusService } from "./../interview-status/interview-status.service"
import * as path from 'path';
import { AllocateRequestDto, StudentDto } from './dto/create-allocation-detail.dto';

@Injectable()
export class AllocationDetailsService {
  constructor(private readonly prisma: PrismaClient, private readonly InterviewStatusService: InterviewStatusService) { }

  getAll() {
    return this.prisma.chitietdotphanbo.findMany();
  }

  getById(madot: string, madotphanbo: string, macongty: string, masv: string) {
    return this.prisma.chitietdotphanbo.findUnique({
      where: { madotphanbo_masv_macongty_madot: { madotphanbo, masv, macongty, madot } },
    });
  }

  async Allocation(CTPBCT: any) {
    const now = new Date();
    for (const sv of CTPBCT.masv) {
      await this.prisma.chitietdotphanbo.create({
        data: {
          madot: CTPBCT.madot,
          madotphanbo: CTPBCT.madotphanbo,
          macongty: CTPBCT.macongty,
          masv: sv,
          ngayphanbo: now,
          ketquapv: '2',
          fileminhchung: null,
          trangthai: 0,
        },
      });
      await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot: CTPBCT.madot, masv: sv } }, data: { trangthai: '5' } })
    }

    return {
      result: "oke",
      message: "Phân bố thành công",
    };
  }



  async InterviewConfirmation(
    madot: string,
    madotphanbo: string,
    masv: string,
    macongty: string,
    ketquapv: string,
    file?: Express.Multer.File,
  ) {
    const record = await this.prisma.chitietdotphanbo.findUnique({
      where: {
        madotphanbo_masv_macongty_madot: { madotphanbo: madotphanbo, masv: masv, macongty: macongty, madot: madot }
      }
    });

    if (!record) {
      return {
        result: "not-exist", message: "Bản ghi không tồn tại", madot: madot,
        madotphanbo: madotphanbo,
        masv: masv,
        macongty: macongty,
        ketquapv: ketquapv,
      };
    }

    const filePath = file ? `/public/proof-file/${file.filename}` : undefined;

    const updated = await this.prisma.chitietdotphanbo.update({
      where: {
        madotphanbo_masv_macongty_madot: { madotphanbo, masv, macongty, madot }
      },
      data: { ketquapv, ...(filePath && { fileminhchung: filePath }) }
    });
    if (ketquapv === '1') {
      await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot, masv } }, data: { trangthai: '1' } });
    } else {
      await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot, masv } }, data: { trangthai: '2' } });
    }
    return { result: "oke", message: "Cập nhật thành công", data: updated };
  }

  async allocateByLecturer(request: AllocateRequestDto) {
    const { lecturers, students } = request;

    // Khởi tạo map giảng viên -> danh sách sinh viên
    const gvAssignments: Record<string, StudentDto[]> = {};
    lecturers.forEach((gv) => (gvAssignments[gv.magiangvien] = []));

    // Phân bổ sinh viên
    for (const sv of students) {
      // Giảng viên có công ty trùng
      const candidates = lecturers.filter(gv => gv.listCongTy.includes(sv.macongty));

      let targetGv: string;

      if (candidates.length > 0) {
        // chọn giảng viên ít sinh viên nhất
        targetGv = candidates.reduce((prev, curr) =>
          gvAssignments[prev.magiangvien].length <= gvAssignments[curr.magiangvien].length
            ? prev
            : curr
        ).magiangvien;
      } else {
        // nếu không trùng công ty, gán giảng viên ít sinh viên nhất
        targetGv = lecturers.reduce((prev, curr) =>
          gvAssignments[prev.magiangvien].length <= gvAssignments[curr.magiangvien].length
            ? prev
            : curr
        ).magiangvien;
      }

      gvAssignments[targetGv].push(sv);
    }

    return {
      result: 'oke',
      message: 'Phân bổ sinh viên thành công (chỉ trả về dữ liệu)',
      assignments: gvAssignments,
    };
  }

}
