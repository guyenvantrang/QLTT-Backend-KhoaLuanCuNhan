import { Module } from '@nestjs/common';
import { BatchsInternshipService } from './batchs-internship.service';
import { BatchsInternshipController } from './batchs-internship.controller';

@Module({
  controllers: [BatchsInternshipController],
  providers: [BatchsInternshipService],
  exports: [BatchsInternshipService], 
})
export class BatchsInternshipModule {} 
