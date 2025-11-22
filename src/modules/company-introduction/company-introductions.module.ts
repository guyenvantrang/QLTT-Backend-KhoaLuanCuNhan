import { Module } from '@nestjs/common';
import { CompanyIntroductionService } from './company-introductions.service';
import { CompanyIntroductionController } from './company-introductions.controller';
import { CompanyModule } from "./../company/companys.module"

@Module({
  imports:[CompanyModule],
  controllers: [CompanyIntroductionController],
  providers: [CompanyIntroductionService],
  exports: [CompanyIntroductionService], 
})
export class CompanyIntroductionModule {} 
