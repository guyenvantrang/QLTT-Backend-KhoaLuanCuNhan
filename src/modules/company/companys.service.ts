import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompanyService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'CTTT';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.congtythuctap.findMany({
      where: { macongty: { startsWith: prefix } },
      select: { macongty: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.macongty.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }



  async getAll(page: number, limit: number) { // Lấy tất cả
    const skip = (page - 1) * limit;
    const totalCount = await this.prisma.congtythuctap.count();
    const totalPages = Math.ceil(totalCount / limit);
    const dulieu = await this.prisma.congtythuctap.findMany({ orderBy: { hoatdong: 'desc' }, skip, take: limit, });
    return { dulieu, totalPages }
  }

  // GET by ID
  getById(macongty: string) {
    return this.prisma.congtythuctap.findUnique({
      where: { macongty },
    });
  }

  // GET by ID
  laycongtyphanbo() {
    return this.prisma.congtythuctap.findMany({
      where: { hoatdong: '1', phanloai: '1' },
    });
  }

  async capnhatvitri(macongty: string, lat: number, long: number) {
    return await this.prisma.congtythuctap.update({ where: { macongty }, data: { lat, long } });
  }

  // CREATE new company
  async create(data: any) {
    data.macongty = await this.generateCongTy();
    return this.prisma.congtythuctap.create({
      data,
    });
  }
  // CREATE new company
  async create_(data: any) {
    data.macongty = await this.generateCongTy();
    const timkiem = await this.prisma.congtythuctap.findFirst({ where: { masothue: data.masothue, phanloai: '1' } })
    if (timkiem) {
      return { result: 'tontai' }
    }
    return this.prisma.congtythuctap.create({
      data,
    });
  }

  // UPDATE company
  async update(macongty: string, dto: UpdateCompanyDto) {
    const timkiem = await this.prisma.congtythuctap.findFirst({ where: { macongty, phanloai: '0' } })
    if (timkiem) {
      return { result: 'no' }
    }
    return this.prisma.congtythuctap.update({
      where: { macongty },
      data: dto,
    });
  }

    // UPDATE company
  async updatedangky(macongty: string, dto: UpdateCompanyDto) {
    const timkiem = await this.prisma.congtythuctap.findFirst({ where: { macongty, phanloai: '0' } })
    if (!timkiem) {
      return { result: 'no' }
    }
    return this.prisma.congtythuctap.update({
      where: { macongty },
      data: dto,
    });
  }

  // DELETE company
  async remove(macongty: string) {
    const timkiem = await this.prisma.congtythuctap.findFirst({ where: { macongty, phanloai: { in: ['0', '2'] }, hoatdong: '1' } })
    if (timkiem) {
      return { result: 'no' }
    }
    return this.prisma.congtythuctap.delete({
      where: { macongty },
    });
  }

  // FILTER companies (exclude macongty and tencongty)
  filter(phanloai?: string, hoatdong?: string) {
    return this.prisma.congtythuctap.findMany({
      where: {
        phanloai: phanloai
          ? { contains: phanloai, mode: 'insensitive' }
          : undefined,
        hoatdong: hoatdong !== undefined && hoatdong !== ""
          ? hoatdong
          : undefined,
      },
    });
  }

  // SEARCH companies by name or code (partial match)
  searchByNameOrCode(keyword: string) {
    return this.prisma.congtythuctap.findMany({
      where: {
        OR: [
          { macongty: { contains: keyword, mode: 'insensitive' } },
          { tencongty: { contains: keyword, mode: 'insensitive' } },
          { diachi: { contains: keyword, mode: 'insensitive' } },
          { email: { contains: keyword, mode: 'insensitive' } },
          { masothue: { contains: keyword, mode: 'insensitive' } },
          { nguoidaidien: { contains: keyword, mode: 'insensitive' } },
        ],
      },
    });
  }




  async  getAllByCompany(macongty: string) {
  return await this.prisma.congtythuctap.findUnique({
    where: { macongty },
    include: {
      // 1️⃣ liên kết trực tiếp
      dangkythuctap: {
        include: {
          sinhvien: true,
          giangvien: true,
          baocaotiendo: {
            include: {
              chitietbaocao: true
            }
          },
          congtychamchiem: true,
          giangvienchamdiem: true,
          phanhoi: {
            include: {
              chitietphanhoi: true
            }
          },
          tailieubaocao: true,
          dotthuctap: true
        }
      },

      // 2️⃣ chi tiết đợt phân bổ
      chitietdotphanbo: {
        include: {
          tinhtrangphongvan: true,
          dangkythuctap: {
            include: {
              sinhvien: true
            }
          }
        }
      }
    }
  });
}

}
