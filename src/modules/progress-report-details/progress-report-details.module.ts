import { Module } from '@nestjs/common';
import { ProgressReportDetailsService } from './progress-report-details.service';
import { ProgressReportDetailsController } from './progress-report-details.controller';

@Module({
  controllers: [ProgressReportDetailsController],
  providers: [ProgressReportDetailsService],
  exports: [ProgressReportDetailsService], 
})
export class ProgressReportDetailsModule {} 
