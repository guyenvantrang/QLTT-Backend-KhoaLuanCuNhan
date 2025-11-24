import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CompanyService } from './../company/companys.service';
import { ProgressReportsService } from './../progress-report/progress-reports.service';
import { ReportDocumentsService } from './../report-documents/report-documents.service';
import { TeacherGradesService } from './../teacher-grades/teacher-grades.service';
import { GradingCompanyService } from './../grading-company/grading-companys.service';
import { FeedbackService } from './../feedback/feedback.service';


@Injectable()
export class RegisterInternshipService {
  constructor(private readonly prisma: PrismaClient, private readonly CompanyService: CompanyService,
    private readonly ProgressReportsService: ProgressReportsService,
    private readonly ReportDocumentsService: ReportDocumentsService,
    private readonly TeacherGradesService: TeacherGradesService,
    private readonly GradingCompanyService: GradingCompanyService,
    private readonly FeedbackService: FeedbackService ) { }
  // <=== Support functions ========================================================================>
  async registerInternship(flag: number, dataDKTT: any, CTTT: any) {
    const ngayDangKy = new Date();
    const existingRegistration = await this.prisma.dangkythuctap.findFirst({
      where: { masv: dataDKTT.masv, madot: dataDKTT.madot },
    });

    if (existingRegistration) {
      return { flag: 'exists', message: 'Student already registered for this batch' };
    }

    if (flag === 0) {
      return this.prisma.dangkythuctap.create({
        data: {
          madot: dataDKTT.madot, masv: dataDKTT.masv, ngaydangky: ngayDangKy, macongty: null,
          magiangvien: null, mabaocao: null, macongtychamdiem: null, maphanhoi: null, madiem: null, matailieu: null, trangthai: '3'
        },
      });
    } else if (flag === 1) {
      const newCompany = await this.CompanyService.create(CTTT);
      return this.prisma.dangkythuctap.create({
        data: {
          madot: dataDKTT.madot, masv: dataDKTT.masv, macongty: newCompany.macongty, ngaydangky: ngayDangKy, ngayphancong: ngayDangKy,
          magiangvien: null, mabaocao: null, macongtychamdiem: null, maphanhoi: null, madiem: null, matailieu: null, trangthai: '1'
        },
      });
    } else {
      throw new Error('Invalid flag value. Must be 0 or 1.');
    }
  }
  // Xóa đăng ký
  async deleteRegistration(madot: string, masv: string) {
    // Lấy đăng ký và thông tin đợt
    const registration = await this.prisma.dangkythuctap.findUnique({
      where: { madot_masv: { madot, masv } },
      include: { dotthuctap: true }, // bao gồm thông tin đợt
    });

    if (!registration) {
      return { flag: 'not_found', message: 'Registration not found' }
    }

    const currentTime = new Date();
    const deadline: Date | null = registration.dotthuctap.thoigianketthucdangky;

    // 1. Kiểm tra thời gian
    if (deadline && currentTime > deadline) {
      return { flag: 'time_exceeded', message: 'Cannot delete: registration period has ended' };
    }

    // 2. Mã công ty null → chỉ xóa đăng ký
    if (!registration.macongty) {
      return this.prisma.dangkythuctap.delete({
        where: { madot_masv: { madot, masv } },
      });
    }

    // 3. Mã công ty không null → kiểm tra phân loại công ty
    const company = await this.prisma.congtythuctap.findUnique({
      where: { macongty: registration.macongty },
    });

    if (!company) {
      return { flag: 'company-not-exists', message: 'Cannot delete: company not exists' };
    }

    if (company.phanloai === '0') {
      // Xóa đồng thời đăng ký và công ty
      await this.prisma.$transaction([
        this.prisma.dangkythuctap.delete({ where: { madot_masv: { madot, masv } } }),
        this.prisma.congtythuctap.delete({ where: { macongty: registration.macongty } }),
      ]);

      return { flag: 'oke' };
    } else {
      throw new Error('Cannot delete registration: company type is 1');
    }
  }
  // 1. Chỉnh sửa thông tin công ty hiện tại
  // =========================
  async editExistingCompany( madot: string, masv: string , companyData: any) {
    const registration = await this.prisma.dangkythuctap.findUnique({
      where: { madot_masv: {madot,masv} },
    });

    if (!registration || !registration.macongty) {
      return { flag: 'not_exists', message: 'Student does not have a company to edit' };
    }

    // Cập nhật thông tin công ty hiện tại
    await this.CompanyService.updatedangky(registration.macongty, companyData);

    return { flag: 'success', message: 'Company information updated', macongty: registration.macongty };
  }
  // =========================
  // 2. Cập nhật trạng thái chưa có công ty (xóa công ty)
  // =========================
  async removeCompany(registrationId: { madot: string; masv: string }) {
    const registration = await this.prisma.dangkythuctap.findUnique({
      where: { madot_masv: registrationId },
      include: { dotthuctap: true, congtythuctap: true }, // include company
    });

    if (!registration) return { flag: 'not_found', message: 'Registration not found' };
    if (!registration.macongty) return { flag: 'no_change', message: 'Student already has no company' };

    const currentTime = new Date();
    const deadline = registration.dotthuctap?.thoigianketthucdangky;
    if (deadline && currentTime > deadline) {
      return { flag: 'time_exceeded', message: 'Cannot remove company: deadline passed' };
    }

    const company = registration.congtythuctap;
    if (!company) return { flag: 'company_not_found', message: 'Company not found' };

    // Nếu phanloai = 1 thì không được xóa công ty, chỉ set null ở registration
    if (company.phanloai === '0') {
      await this.prisma.dangkythuctap.update({
        where: { madot_masv: registrationId },
        data: { macongty: null, trangthai: '0' },
      });
      await this.prisma.$transaction([
        this.prisma.dangkythuctap.update({
          where: { madot_masv: registrationId },
          data: { macongty: null, trangthai: '0' },
        }),
        this.prisma.congtythuctap.delete({ where: { macongty: company.macongty } }),
      ]);
      return { flag: 'removed_from_student', message: 'Company removed from student, company retained' };
    }
    return { flag: 'can-not-change', message: 'you cant change this register' };
  }


  // =========================
  // 3. Cập nhật trạng thái đã có công ty (thêm hoặc đổi công ty)
  // =========================
  async addOrChangeCompany(registrationId: { madot: string; masv: string }, companyData: any) {
    const registration = await this.prisma.dangkythuctap.findUnique({
      where: { madot_masv: registrationId },
    });

    if (!registration) {
      return { flag: 'not_found', message: 'Registration not found' };
    }

    let newCompanyId: string;

    if (!registration.macongty) {
      // Nếu chưa có công ty → tạo mới
      const newCompany = await this.CompanyService.create(companyData);
      newCompanyId = newCompany.macongty;
    } else {
      // Nếu đã có công ty → tạo công ty mới hoặc đổi sang công ty khác
      const newCompany = await this.CompanyService.create(companyData);
      newCompanyId = newCompany.macongty;
    }

    // Cập nhật macongty trong bảng dangkythuctap
    await this.prisma.dangkythuctap.update({
      where: { madot_masv: registrationId },
      data: { macongty: newCompanyId, trangthai: '1' },
    });

    return { flag: 'success', message: 'Company added/changed successfully', macongty: newCompanyId };
  }

  async OfficialConfirmation(madot: string, masv: string, macongty: string) {
    return this.prisma.dangkythuctap.update({
      where: {
        madot_masv: {
          madot,
          masv,
        },
      },
      data: {
        macongty,
        trangthai: '1'
      },
    });
  }


  async AssignInstructors(PCGV: any) {
    const currentTime = new Date();
    const assignList = PCGV.masv.slice(0, PCGV.soluongsv);
    for (const sv of assignList) {
      const baocao = await this.ProgressReportsService.CreateAuto();
      const phanhoi = await this.FeedbackService.create();
      const giangvienchamdiem = await this.TeacherGradesService.create();
      const congtychamchiem = await this.GradingCompanyService.create();
      const baocaoketthuc = await this.ReportDocumentsService.createauto();

      await this.prisma.dangkythuctap.update({
        where: { madot_masv: { madot: PCGV.madot, masv: sv } }, data: {
          magiangvien: PCGV.magiangvien,
          mabaocao: baocao.mabaocao,
          macongtychamdiem: congtychamchiem.macongtychamdiem,
          maphanhoi: phanhoi.maphanhoi,
          madiem: giangvienchamdiem.madiem,
          matailieu:baocaoketthuc.matailieu,
          ngayphancong:currentTime
        }
      })
    }
    const excess = PCGV.masv.slice(PCGV.soluong);
    return { result: "oke", assigned: assignList, excess }
  }

  // async ReportDocument(TLBC: any) {
  //   for (const sv of TLBC.masv) {
  //     const baocao = await this.ReportDocumentsService.createauto(TLBC.hanbaocao);

  //     await this.prisma.dangkythuctap.update({
  //       where: { madot_masv: { madot: TLBC.madot, masv: sv } }, data: {
  //         matailieu: baocao.matailieu
  //       }
  //     })
  //   }
  //   return { result: "oke" }
  // }

  // <=== Main functions ===========================================================================>
  // <=== filter functions =========================================================================>
  // <=== find functions ===========================================================================>
  getAll() {
    return this.prisma.dangkythuctap.findMany();
  }

  getById(madot: string, masv: string) {
    return this.prisma.dangkythuctap.findUnique({
      where: { madot_masv: { madot, masv } },
    });
  }


}

// admin : lọc sinh viên chưa có công ty , tìm kiếm theo mã sinh viên , tìm kiếm theo ngày đăng ký ,