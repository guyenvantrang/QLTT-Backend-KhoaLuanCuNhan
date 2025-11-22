import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateIntershipAllocationDto } from "./dto/update-internship-allocation.dto"
import { CreateIntershipAllocationDto } from "./dto/create-internship-allocation.dto"
import { FilterIntershipAllocationDto } from "./dto/filter-internship-allocation.dto"
import { CompanyPayload, StudentPayload } from './dto/phan-bo-theo-dia-chi.dto';

@Injectable()
export class InternshipAllocationsService {
  constructor(private readonly prisma: PrismaClient) { }
  async generatePhanBo(): Promise<string> {
    const prefix = 'PBCT';

    // Lấy tất cả mã công ty bắt đầu bằng CTTT
    const allCompanies = await this.prisma.phanbosinhvien.findMany({
      where: { madotphanbo: { startsWith: prefix } },
      select: { madotphanbo: true }
    });

    let maxNumber = 0;
    for (const c of allCompanies) {
      const num = parseInt(c.madotphanbo.slice(prefix.length), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }

    // Sinh mã mới +1
    const newNumber = maxNumber + 1;
    return prefix + newNumber.toString().padStart(3, '0');
  }



  // GET all companies
  getAll(madot: string) {
    return this.prisma.phanbosinhvien.findMany({ where: { madot } });
  }

  // GET by ID
  getById(madotphanbo: string) {
    return this.prisma.phanbosinhvien.findUnique({
      where: { madotphanbo },
    });
  }

  async xacnhanrotvinhvien(madot: string, masv: string) {
    const xacnhan = await this.prisma.dangkythuctap.findFirst({ where: { madot, masv } })
    if (!xacnhan) {
      return { result: 'no' }
    }
    await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot, masv } }, data: { trangthai: '4' } })
    return { result: 'oke' }
  }

  async chuyendotphanbomoi(madot: string, masv: string) {
    const xacnhan = await this.prisma.dangkythuctap.findFirst({ where: { madot, masv } })
    if (!xacnhan) {
      return { result: 'no' }
    }
    await this.prisma.dangkythuctap.update({ where: { madot_masv: { madot, masv } }, data: { trangthai: '3' } })
    return { result: 'oke' }
  }

  async traloiphanhoi(madot: string, masv: string, madotphanbo: string, matinhtrang: string, huonggiaiquyet: string) {
    await this.prisma.tinhtrangphongvan.update({ where: { madot_madotphanbo_masv_matinhtrang: { madot, masv, madotphanbo, matinhtrang } },
       data: { huonggiaiquyet } })
    return { result: 'oke' }
  }



  layDanhSachTheoSinhVien(masv: string, madot: string) {
    return this.prisma.phanbosinhvien.findMany({
      where: {
        chitietdotphanbo: {
          some: { masv, madot }, // chỉ lấy các phân bố mà sinh viên tham gia
        },
      },
      include: {
        chitietdotphanbo: {
          where: { masv, madot },
          include: {
            dangkythuctap: true,
            congtythuctap: true,
            phanbosinhvien: true,
            tinhtrangphongvan: true,
          },
        },
        dotthuctap: true,
      },
    });
  }


  async create(data: any) {
    data.madotphanbo = await this.generatePhanBo();
    return this.prisma.phanbosinhvien.create({
      data: {       // 👈 BẮT BUỘC phải có `data: { ... }`
        ...data,
        ngaytao: new Date(),
      },
    });
  }

  // UPDATE company
  update(dto: UpdateIntershipAllocationDto) {
    return this.prisma.phanbosinhvien.update({
      where: { madotphanbo: dto.madotphanbo },
      data: { mota: dto.mota },
    });
  }

  // DELETE company
  async remove(madotphanbo: string) {
    const timkiem = await this.prisma.chitietdotphanbo.findMany({ where: { madotphanbo } });
    if (timkiem.length > 0) {
      return { result: "no", data: timkiem }
    }
    return this.prisma.phanbosinhvien.delete({
      where: { madotphanbo },
    });
  }



  // SEARCH companies by name or code (partial match)
  searchByNameOrCode(keyword: string) {
    return this.prisma.phanbosinhvien.findMany({
      where: {
        OR: [
          { madotphanbo: { contains: keyword, mode: 'insensitive' } },
          { madot: { contains: keyword, mode: 'insensitive' } },
          { mota: { contains: keyword, mode: 'insensitive' } },
        ],
      },
    });
  }

  // Haversine distance
  private distance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  allocateStudents(
    students: StudentPayload[],
    companies: CompanyPayload[],
  ) {
    // Tạo bản sao tránh mutate dữ liệu gốc
    const studentsCopy = [...students]; // danh sách sinh viên còn phân bổ
    const result = companies.map(c => ({
      ...c,
      students: [] as (StudentPayload & { distance: number })[],
    }));

    // Duyệt theo thứ tự công ty trong danh sách (ưu tiên công ty trước)
    for (let companyIndex = 0; companyIndex < result.length; companyIndex++) {
      const company = result[companyIndex];

      // Lấy số lượng slot của công ty
      const slots = company.soluong;

      // Nếu không còn slot hoặc không còn sinh viên thì bỏ qua
      if (slots <= 0 || studentsCopy.length === 0) continue;

      // Tìm sinh viên gần nhất cho số slot này
      const selectedStudents: (StudentPayload & { distance: number })[] = [];

      while (selectedStudents.length < slots && studentsCopy.length > 0) {
        let minDistance = Infinity;
        let chosenStudentIndex: number | null = null;

        for (let i = 0; i < studentsCopy.length; i++) {
          const student = studentsCopy[i];
          const d = this.distance(student.lat, student.long, company.lat, company.long);
          if (d < minDistance) {
            minDistance = d;
            chosenStudentIndex = i;
          }
        }

        if (chosenStudentIndex === null) break;

        const chosenStudent = studentsCopy.splice(chosenStudentIndex, 1)[0];
        selectedStudents.push({ ...chosenStudent, distance: minDistance });
      }

      company.students = selectedStudents;
    }

    return result;
  }




}
