import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateTeacherGradesDto } from "./dto/update-teacher-grades.dto"

@Injectable()
export class TeacherGradesService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'MCTBC';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.giangvienchamdiem.findMany({
      where: { madiem: { startsWith: prefix } },
      select: { madiem: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.madiem.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.giangvienchamdiem.findMany();
  }

  getById(madiem: string) {
    return this.prisma.giangvienchamdiem.findUnique({
      where: { madiem },
    });
  }

  // CREATE new company
  async create() {
    const madiem = await this.generateCongTy();
    return this.prisma.giangvienchamdiem.create({
      data: { madiem: madiem }
    });
  }

  // UPDATE company
  update(dto: UpdateTeacherGradesDto) {
    return this.prisma.giangvienchamdiem.update({
      where: { madiem: dto.madiem },
      data: dto,
    });
  }

  // DELETE company
  remove(madiem: string) {
    return this.prisma.giangvienchamdiem.delete({
      where: { madiem },
    });
  }
}
