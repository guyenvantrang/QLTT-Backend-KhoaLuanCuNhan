import { Module } from '@nestjs/common';
import { InterviewStatusService } from './interview-status.service';
import { InterviewStatusController } from './interview-status.controller';

@Module({
  controllers: [InterviewStatusController],
  providers: [InterviewStatusService],
  exports: [InterviewStatusService], 
})
export class InterviewStatusModule {} 
