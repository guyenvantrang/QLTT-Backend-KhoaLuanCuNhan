import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateInterviewStatus } from "./dto/update-interview-status.dto"

@Injectable()
export class InterviewStatusService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateTinhTrang(): Promise<string> {
    const prefix = 'TTPV';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.tinhtrangphongvan.findMany({
      where: { matinhtrang: { startsWith: prefix } },
      select: { matinhtrang: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.matinhtrang.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.tinhtrangphongvan.findMany();
  }

  getById(madot: string, madotphanbo: string, masv: string, matinhtrang: string) {
    return this.prisma.tinhtrangphongvan.findUnique({
      where: {
        madot_madotphanbo_masv_matinhtrang: {
          madot: madot, madotphanbo: madotphanbo, masv: masv, matinhtrang: matinhtrang
        }
      },
    });
  }
  async create(data: any) {
    data.matinhtrang = await this.generateTinhTrang();
    return this.prisma.tinhtrangphongvan.create({
      data,
    });
  }

  // UPDATE company
  update(madot: string, madotphanbo: string, masv: string, matinhtrang: string, dto: UpdateInterviewStatus) {
    return this.prisma.tinhtrangphongvan.update({
      where: {
        madot_madotphanbo_masv_matinhtrang: {
          madot: madot, madotphanbo: madotphanbo, masv: masv, matinhtrang: matinhtrang
        }
      },
      data: dto,
    });
  }

  // DELETE company
  remove(madot: string, madotphanbo: string, masv: string, matinhtrang: string) {
    return this.prisma.tinhtrangphongvan.delete({
      where: {
        madot_madotphanbo_masv_matinhtrang: {
          madot: madot, madotphanbo: madotphanbo, masv: masv, matinhtrang: matinhtrang
        }
      },
    });
  }
}
