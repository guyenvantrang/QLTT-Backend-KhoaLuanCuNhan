import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateProgressReportDto } from "./dto/update-progress-reports.dto"

@Injectable()
export class ProgressReportsService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'BCTD';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.baocaotiendo.findMany({
      where: { mabaocao: { startsWith: prefix } },
      select: { mabaocao: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.mabaocao.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }

  getAll() {
    return this.prisma.baocaotiendo.findMany();
  }

  getById(mabaocao: string) {
    return this.prisma.baocaotiendo.findUnique({
      where: { mabaocao },
    });
  }
  // CREATE new company
  async create(data: any) {
    data.macongty = await this.generateCongTy();
    return this.prisma.baocaotiendo.create({
      data,
    });
  }
  async CreateAuto() {
    const mabaocao = await this.generateCongTy();
    return this.prisma.baocaotiendo.create({ data: { mabaocao: mabaocao, mota: "Báo cáo tiến độ" } });
  }

  // UPDATE company
  update(mabaocao: string, dto: UpdateProgressReportDto) {
    return this.prisma.baocaotiendo.update({
      where: { mabaocao },
      data: dto,
    });
  }

  // DELETE company
  remove(mabaocao: string) {
    return this.prisma.baocaotiendo.delete({
      where: { mabaocao },
    });
  }
}
