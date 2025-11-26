import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { create } from 'node:domain';

@Injectable()
export class FeedbackDetailsService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateTinhTrang(): Promise<string> {
    const prefix = 'CTPH';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.chitietphanhoi.findMany({
      where: { mactph: { startsWith: prefix } },
      select: { mactph: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.mactph.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.sinhvien.findMany();
  }

  getById(mactph: string) {
    return this.prisma.chitietphanhoi.findUnique({
      where: { mactph },
    });
  }
  async taochitietphanhoi(data: any) {
    data.mactph = await this.generateTinhTrang()
    return await this.prisma.chitietphanhoi.create({ data })
  }
  async capnhatchitietphanhoi(data: any) {
    return await this.prisma.chitietphanhoi.update({ where: { mactph: data.mactph, maphanhoi: data.maphanhoi }, data })
  }
  async giangvientraloiphanhoi(mactph: string, traloiph: string) {
    return await this.prisma.chitietphanhoi.update({ where: { mactph: mactph }, data: { traloiph } })
  }
  async xoachitietphanhoi(mactph: string) {
    return await this.prisma.chitietphanhoi.delete({ where: { mactph } })
  }
}
