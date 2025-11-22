import { Controller, Get, Param } from '@nestjs/common';
import { GradingCompanyService } from './grading-companys.service';

@Controller('GradingCompany')
export class GradingCompanyController {
  constructor(private readonly usersService: GradingCompanyService) {}

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':macongtychamdiem')
  findOne(@Param('macongtychamdiem') macongtychamdiem: string) {
    return this.usersService.getById(macongtychamdiem);
  }
}
