import { Module } from '@nestjs/common';
import { TeacherModule } from './modules/teachers/teachers.module';
import { StudentModule } from './modules/student/students.module';
import { CompanyModule } from './modules/company/companys.module';
import { FeedbackModule } from './modules/feedback/feedback.module';
import { GradingCompanyModule } from './modules/grading-company/grading-companys.module';
import { ReportDocumentsModule } from './modules/report-documents/report-documents.module';
import { FeedbackDetailsModule } from './modules/feedback-details/feedback-details.module';
import { TeacherGradesModule } from './modules/teacher-grades/teacher-grades.module';
import { ProgressReportDetailsModule } from './modules/progress-report-details/progress-report-details.module';
import { InterviewStatusModule } from './modules/interview-status/interview-status.module';
import { ProgressReportsModule } from './modules/progress-report/progress-reports.module';
import { AllocationDetailsModule } from './modules/allocation-details/allocation-details.module';
import { InternshipAllocationsModule } from './modules/internship-allocation/internship-allocations.module';
import { RegisterInternshipModule } from './modules/register-internship/register-internships.module';
import { CompanyIntroductionModule } from './modules/company-introduction/company-introductions.module';
import { BatchsInternshipModule } from './modules/batchs-internship/batchs-internship.module';
import { PrismaModule } from './database/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module'

@Module({
    imports: [PrismaModule, TeacherModule, BatchsInternshipModule, StudentModule, CompanyModule, CompanyIntroductionModule,
        RegisterInternshipModule, InternshipAllocationsModule, InterviewStatusModule, AllocationDetailsModule,
        ProgressReportsModule, ProgressReportDetailsModule , FeedbackModule , FeedbackDetailsModule , TeacherGradesModule,
        ReportDocumentsModule ,GradingCompanyModule , AuthModule
    ],
})
export class AppModule { }
