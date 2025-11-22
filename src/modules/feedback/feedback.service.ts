import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateFeedbackDto } from "./dto/update-feedback.dto"

@Injectable()
export class FeedbackService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'MPH';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.phanhoi.findMany({
      where: { maphanhoi: { startsWith: prefix } },
      select: { maphanhoi: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.maphanhoi.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.phanhoi.findMany();
  }

  getById(maphanhoi: string) {
    return this.prisma.phanhoi.findUnique({
      where: { maphanhoi },
    });
  }
  // CREATE new company
  async create() {
    const madiem = await this.generateCongTy();
    return this.prisma.phanhoi.create({
      data: { maphanhoi: madiem, tieude: "Nơi phản hồi" }
    });
  }

  // UPDATE company
  update(dto: UpdateFeedbackDto) {
    return this.prisma.phanhoi.update({
      where: { maphanhoi: dto.maphanhoi },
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
