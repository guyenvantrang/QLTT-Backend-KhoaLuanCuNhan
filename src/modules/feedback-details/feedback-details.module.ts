import { Module } from '@nestjs/common';
import { FeedbackDetailsService } from './feedback-details.service';
import { FeedbackDetailsController } from './feedback-details.controller';

@Module({
  controllers: [FeedbackDetailsController],
  providers: [FeedbackDetailsService],
  exports: [FeedbackDetailsService], 
})
export class FeedbackDetailsModule {} 
