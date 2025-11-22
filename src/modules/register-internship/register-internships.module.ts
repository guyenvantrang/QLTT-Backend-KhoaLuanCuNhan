import { Module } from '@nestjs/common';
import { RegisterInternshipService } from './register-internships.service';
import { RegisterInternshipController } from './register-internships.controller';
import { CompanyModule } from './../company/companys.module';
import { ProgressReportsModule } from './../progress-report/progress-reports.module';
import { ReportDocumentsModule } from './../report-documents/report-documents.module';

import { TeacherGradesModule } from './../teacher-grades/teacher-grades.module';
import { GradingCompanyModule } from './../grading-company/grading-companys.module';
import { FeedbackModule } from './../feedback/feedback.module';

@Module({
  imports: [CompanyModule, ProgressReportsModule, ReportDocumentsModule, TeacherGradesModule, GradingCompanyModule, FeedbackModule],
  controllers: [RegisterInternshipController],
  providers: [RegisterInternshipService],
  exports: [RegisterInternshipService],
})
export class RegisterInternshipModule { } 
