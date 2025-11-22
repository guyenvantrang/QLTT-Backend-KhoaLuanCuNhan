import { Module } from '@nestjs/common';
import { InternshipAllocationsService } from './internship-allocations.service';
import { InternshipAllocationsController } from './internship-allocations.controller';

@Module({
  controllers: [InternshipAllocationsController],
  providers: [InternshipAllocationsService],
  exports: [InternshipAllocationsService], 
})
export class InternshipAllocationsModule {} 
