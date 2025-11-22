import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class FeedbackDetailsService {
  constructor(private readonly prisma: PrismaClient) {}

  getAll() {
    return this.prisma.sinhvien.findMany();
  }

  getById(mactph: string) {
    return this.prisma.chitietphanhoi.findUnique({
      where: { mactph },
    });
  }
}
