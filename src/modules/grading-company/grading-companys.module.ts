import { Module } from '@nestjs/common';
import { GradingCompanyService } from './grading-companys.service';
import { GradingCompanyController } from './grading-companys.controller';

@Module({
  controllers: [GradingCompanyController],
  providers: [GradingCompanyService],
  exports: [GradingCompanyService], 
})
export class GradingCompanyModule {} 
