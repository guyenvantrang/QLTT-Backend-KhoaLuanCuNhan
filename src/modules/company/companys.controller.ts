import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CompanyService } from './companys.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) { }

  // GET all companies
  @ApiOperation({ summary: 'Get all companies' })
  @Get('get-all-data/:page/:limit')
  findAll(@Param('page') page: number, @Param('limit') limit: number) {
    return this.companyService.getAll(page, limit);
  }

  // GET by ID
  @ApiOperation({ summary: 'Get a company by ID' })
  @Get('get-data-by-id/:macongty')
  findOne(@Param('macongty') macongty: string) {
    return this.companyService.getById(macongty);
  }

  // CREATE new company
  @ApiOperation({ summary: 'Create a new company (auto-generate code)' })
  @Post('create-company')
  create(@Body() dto: CreateCompanyDto) {
    return this.companyService.create_(dto);
  }

  // UPDATE existing company
  @ApiOperation({ summary: 'Update an existing company' })
  @Patch('update-company/:macongty')
  update(@Param('macongty') macongty: string, @Body() dto: UpdateCompanyDto) {
    return this.companyService.update(macongty, dto);
  }

  // DELETE company
  @ApiOperation({ summary: 'Delete a company by ID' })
  @Delete('delete-company/:macongty')
  remove(@Param('macongty') macongty: string) {
    return this.companyService.remove(macongty);
  }

  // FILTER companies by other attributes (excluding code and name)
  @ApiOperation({ summary: 'Filter companies by other attributes' })
  @Get('filter')
  filter(@Query('phanloai') phanloai: string, @Query('hoatdong') hoatdong: string) {
    return this.companyService.filter(phanloai, hoatdong);
  }

  // SEARCH companies by name or code (partial match)
  @ApiOperation({ summary: 'Search companies by code or name (partial match)' })
  @Get('search/:keyword')
  search(@Param('keyword') keyword: string) {
    return this.companyService.searchByNameOrCode(keyword);
  }

  // SEARCH companies by name or code (partial match)
  @ApiOperation({ summary: 'Search companies by code or name (partial match)' })
  @Get('laycongtyphanbo')
  laycongtyphanbo() {
    return this.companyService.laycongtyphanbo();
  }
  // UPDATE existing company
  @ApiOperation({ summary: 'Update an existing company' })
  @Patch('cap-nhat-vi-tri/:macongty/:lat/:long')
  capnhatvitri(@Param('macongty') macongty: string, @Param('lat') lat: number, @Param('long') long: number) {
    return this.companyService.capnhatvitri(macongty, lat, long);
  }






   @Get(':macongty')
  async getAllDataByCompany(@Param('macongty') macongty: string) {
    const data = await this.companyService.getAllByCompany(macongty);
    return {
      message: 'Lấy dữ liệu thành công',
      data
    };
  }
}
