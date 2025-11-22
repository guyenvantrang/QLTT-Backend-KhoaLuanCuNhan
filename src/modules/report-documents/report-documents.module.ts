import { Module } from '@nestjs/common';
import { ReportDocumentsService } from './report-documents.service';
import { ReportDocumentsController } from './report-documents.controller';

@Module({
  controllers: [ReportDocumentsController],
  providers: [ReportDocumentsService],
  exports: [ReportDocumentsService], 
})
export class ReportDocumentsModule {} 
