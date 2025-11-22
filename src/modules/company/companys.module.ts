import { Module } from '@nestjs/common';
import { CompanyService } from './companys.service';
import { CompanyController } from './companys.controller';

@Module({
  controllers: [CompanyController],
  providers: [CompanyService],
  exports: [CompanyService], 
})
export class CompanyModule {} 
