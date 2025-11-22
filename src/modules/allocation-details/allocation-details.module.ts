import { Module } from '@nestjs/common';
import { AllocationDetailsService } from './allocation-details.service';
import { AllocationDetailsController } from './allocation-details.controller';
import { InterviewStatusModule } from "./../interview-status/interview-status.module"

@Module({
  imports:[InterviewStatusModule],
  controllers: [AllocationDetailsController],
  providers: [AllocationDetailsService],
  exports: [AllocationDetailsService], 
})
export class AllocationDetailsModule {} 
