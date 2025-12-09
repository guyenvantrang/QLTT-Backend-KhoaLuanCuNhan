import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateCompanyGradesDto } from "./dto/update-grading-company.dto"

@Injectable()
export class GradingCompanyService {
  constructor(private readonly prisma: PrismaClient) { }
  async generateCongTy(): Promise<string> {
    const prefix = 'CTCD';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.congtychamchiem.findMany({
      where: { macongtychamdiem: { startsWith: prefix } },
      select: { macongtychamdiem: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.macongtychamdiem.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }
  getAll() {
    return this.prisma.congtychamchiem.findMany();
  }

  getById(macongtychamdiem: string) {
    return this.prisma.congtychamchiem.findUnique({
      where: { macongtychamdiem },
    });
  }
  // CREATE new company
  async create() {
    const madiem = await this.generateCongTy();
    return this.prisma.congtychamchiem.create({
      data: { macongtychamdiem: madiem }
    });
  }

  // UPDATE company
  // update(dto: UpdateCompanyGradesDto) {
  //   return this.prisma.giangvienchamdiem.update({
  //     where: { madiem: dto.macongtychandiem },
  //     data: dto,
  //   });
  // }

  // DELETE company
  remove(macongtychamdiem: string) {
    return this.prisma.congtychamchiem.delete({
      where: { macongtychamdiem },
    });
  }
  async congtydangnhap(masothue: string, matkhau: string) {
    const danhSach = await this.prisma.congtythuctap.findMany({
      where: { masothue }
    });

    if (danhSach.length === 0) {
      return { result: "no" };
    }

    // lọc công ty đúng mật khẩu (trường hợp nhiều công ty cùng masothue)
    const congTyDung = danhSach.find(ct => ct.matkhau === matkhau);

    if (!congTyDung) {
      return { result: "no" };
    }

    return {
      result: "oke",
      data: congTyDung,
      list_cong_ty: danhSach.map(c => ({
      macongty: c.macongty,
      phanloai: c.phanloai
    }))
    };
  }


  laydanhsachchamdiem(macongty: string) {
    return this.prisma.congtythuctap.findFirst({
      where: { macongty },
      include: {
        dangkythuctap: {
          include: {
            sinhvien: true,
            dotthuctap: true,
            congtychamchiem: true,
            giangvien: true
          }
        }
      }
    });
  }
  async congtychamdiem(macongtychamdiem: string, data: any) {

    return await this.prisma.congtychamchiem.update({
      where: { macongtychamdiem },
      data
    });
  }

}
