import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { RegisterInternshipService } from './register-internships.service';
import { RegisterInternshipBodyDto } from './dto/register-internship-body.dto';
import { UpdateCompanyDto } from '../company/dto/update-company.dto';
import { CreateCompanyDto } from '../company/dto/create-company.dto';
import { AssignInstructors } from './dto/assign-instructors.dto';
import { ReportDocument } from './dto/report-document.dto';

@Controller('RegisterInternship')
export class RegisterInternshipController {
  constructor(private readonly usersService: RegisterInternshipService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get('seach-by-id-batch-student/:madot/:masv')
  findOne(@Param('madot') madot: string, @Param('masv') masv: string, @Param('macongty') macongty: string) {
    return this.usersService.getById(madot, masv);
  }
  @Post('register')
  async register(@Body() body: RegisterInternshipBodyDto) {
    const { flag, dataDKTT, dataCTTT } = body;
    return this.usersService.registerInternship(flag, dataDKTT, dataCTTT || {});
  }
  @Delete('delete-registration/:madot/:masv')
  async deleteRegistration(@Param('madot') madot: string, @Param('masv') masv: string
  ) {
    try {
      const result = await this.usersService.deleteRegistration(madot, masv);
      return result;
    } catch (error) {
      // Nếu muốn trả về flag thay vì exception, bạn có thể parse error message
      return { flag: 'error', message: error.message };
    }
  }
  // ===========================
  // Cập nhật trạng thái chưa có công ty
  // ===========================
  @Put('set-no-company/:madot/:masv')
  async setNoCompany(@Param('madot') madot: string, @Param('masv') masv: string
  ) {
    return this.usersService.removeCompany({ madot, masv });
  }

  // ===========================
  // Cập nhật trạng thái đã có công ty
  // ===========================
  @Put('set-company/:madot/:masv')
  async setCompany(
    @Param('madot') madot: string,
    @Param('masv') masv: string,
    @Body() companyData: CreateCompanyDto
  ) {
    return this.usersService.addOrChangeCompany({ madot, masv }, companyData);
  }

  // ===========================
  // Chỉnh sửa thông tin công ty
  // ===========================
  @Put('edit-company/:madot/:masv')
  async editCompany(
    @Param('madot') madot: string,
    @Param('masv') masv: string,
    @Body() companyData: UpdateCompanyDto
  ) {
    return this.usersService.editExistingCompany(madot, masv, companyData);
  }

  @Put('Official-Confirmation/:madot/:masv/:macongty')
  async Confirmation(
    @Param('madot') madot: string,
    @Param('masv') masv: string,
    @Param('macongty') macongty: string,
  ) {
    return this.usersService.OfficialConfirmation(madot, masv, macongty);
  }

  @Put('Assign-Instructors')
  async AssignInstructors(@Body() Data: AssignInstructors) {
    return this.usersService.AssignInstructors(Data);
  }

//   @Put('report-document')
//   async ReportDocument(@Body() Data: ReportDocument) {
//     return this.usersService.ReportDocument(Data);
//   }
}
