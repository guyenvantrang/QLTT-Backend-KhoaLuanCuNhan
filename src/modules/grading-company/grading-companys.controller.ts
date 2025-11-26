import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { GradingCompanyService } from './grading-companys.service';
import { UpdateCompanyGradesDto } from './dto/update-grading-company.dto';

@Controller('GradingCompany')
export class GradingCompanyController {
  constructor(private readonly usersService: GradingCompanyService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':macongtychamdiem')
  findOne(@Param('macongtychamdiem') macongtychamdiem: string) {
    return this.usersService.getById(macongtychamdiem);
  }

  @Get('thongtincongty/:macongty')
  laythongtincongty(@Param('macongty') macongty: string) {
    return this.usersService.laydanhsachchamdiem(macongty);
  }

  @Post("dangnhap/:masothue/:matkhau")
  async dangNhap(@Param('masothue') masothue: string, @Param('matkhau') matkhau: string) {
    const result = await this.usersService.congtydangnhap(masothue, matkhau);
    return result;
  }

  @Post("congty-cham-diem/:macongtychamdiem")
  async congTyChamDiem(@Param('macongtychamdiem') macongtychamdiem: string, @Body() data: UpdateCompanyGradesDto) {
    try {
      const updated = await this.usersService.congtychamdiem(macongtychamdiem, data);
      return {
        result: "oke",
        data: updated,
      };
    } catch (error) {
      console.log("Lỗi cập nhật chấm điểm:", error);

      return {
        result: "no",
        message: "Cập nhật thất bại",
      };
    }
  }

}
