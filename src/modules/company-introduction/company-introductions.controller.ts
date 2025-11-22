import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CompanyIntroductionService } from './company-introductions.service';
import { ApiOperation } from '@nestjs/swagger';
import { CompanyUntroductionDto } from "./dto/introduction.dto"
import { CreateCompanyDto } from "./../company/dto/create-company.dto"
@Controller('CompanyIntroduction')
export class CompanyIntroductionController {
  constructor(private readonly usersService: CompanyIntroductionService) { }

  @Get('get-all-data/:page/:limit')
  findAll(@Param('page') page: number, @Param('limit') limit: number) {
    return this.usersService.getAll(page, limit);
  }

  @Get('get-by-id/:madexuat/:macongty/:magiangvien')
  findOne(@Param('madexuat') madexuat: string) {
    return this.usersService.getById(madexuat);
  }

  @ApiOperation({ summary: 'Get internship batch information by batch code' })
  @Get('get-data-by-id-and-name')
  getByIdAndName(@Query('madexuat') madexuat?: string, @Query('macongty') macongty?: string, @Query('magiangvien') magiangvien?: string) {
    return this.usersService.getByIdAndName(madexuat, macongty, magiangvien);
  }

  // GET internship batch by code
  @ApiOperation({ summary: 'Get internship batch information by batch code' })
  @Get('get-data-by-status/:status')
  getByStatus(@Param('status') status: string) {
    return this.usersService.getByStatus(status);
  }


  @ApiOperation({ summary: 'Create ' })
  @Post('Company-recommendation')
  Create(@Body() body: CompanyUntroductionDto) {
    return this.usersService.CompanyRecommendation(body.GTCT, body.CTTT);
  }

  @ApiOperation({ summary: 'Xóa công ty ' })
  @Delete('delete-company-introduction/:madexuat_')
  Delete(@Param('madexuat_') madexuat_: string) {
    return this.usersService.deleteCompanyIntrucduction(madexuat_);
  }

  @ApiOperation({ summary: 'Cập nhật thông tin công ty ' })
  @Put('update-company-introduction/:madexuat')
  Update(@Param('madexuat') madexuat: string, @Body() companyData: CreateCompanyDto) {
    return this.usersService.UpdateCompany(madexuat, companyData);
  }

  @ApiOperation({ summary: 'Cập nhật thông tin công ty ' })
  @Put('xac-thuc-thanh-cong/:madexuat/:magiangvien/:macongty')
  xacthucthanhcong(@Param('madexuat') madexuat: string, @Param('magiangvien') magiangvien: string, @Param('macongty') macongty: string) {
    return this.usersService.xacthucthanhcong(madexuat, magiangvien, macongty);
  }

  @ApiOperation({ summary: 'Cập nhật thông tin công ty ' })
  @Put('xac-thuc-khong-thanh-cong/:madexuat/:magiangvien/:macongty')
  xacthuckhongthanhcong(@Param('madexuat') madexuat: string, @Param('magiangvien') magiangvien: string, @Param('macongty') macongty: string) {
    return this.usersService.xacthuckhongthanhcong(madexuat, magiangvien, macongty);
  }

  @ApiOperation({ summary: 'Cập nhật thông tin công ty ' })
  @Get('thong-so/:magiangvien')
  thongso(@Param('magiangvien') magiangvien: string) {
    return this.usersService.thongso(magiangvien);
  }
}


