import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateProgressReportDetailDto } from "./dto/update-progress-report-details.dto"

@Injectable()
export class ProgressReportDetailsService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'MCTBC';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.chitietbaocao.findMany({
      where: { machitiet: { startsWith: prefix } },
      select: { machitiet: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.machitiet.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.chitietbaocao.findMany();
  }

  getById(machitiet: string) {
    return this.prisma.chitietbaocao.findUnique({
      where: { machitiet },
    });
  }
  // CREATE new company
  async create(data: any) {
    data.machitiet = await this.generateCongTy();
    return this.prisma.chitietbaocao.create({
      data: { ...data, thoihan: new Date(), trangthai: 0}
    });
  }

  // UPDATE company
  update(dto: UpdateProgressReportDetailDto) { 
    return this.prisma.chitietbaocao.update({
      where: {machitiet:dto.machitiet },
      data: dto,
    });
  }

  // DELETE company
  remove(machitiet: string) {
    return this.prisma.chitietbaocao.delete({
      where: { machitiet },
    });
  }
  async LecturersEvaluateProgress(machitiet: string, giangviendanhgia: string) {
    await this.prisma.chitietbaocao.update(
      {
        where: { machitiet }, data: { giangviendanhgia: giangviendanhgia }
      });
    return { result: "oke" }
  }
  async InstructorConfirmed(machitiet: string) {
    const timkiem = await this.prisma.chitietbaocao.findFirst({ where: { machitiet } });
    if (timkiem?.trangthai === 0) {
      await this.prisma.chitietbaocao.update(
        {
          where: { machitiet }, data: { trangthai: 1 }
        });
      return { result: "oke" }
    }
    await this.prisma.chitietbaocao.update(
      {
        where: { machitiet }, data: { trangthai: 0 }
      });
    return { result: "oke" }
  }
}
