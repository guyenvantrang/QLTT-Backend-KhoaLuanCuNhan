import { Controller, Get, Param } from '@nestjs/common';
import { FeedbackDetailsService } from './feedback-details.service';

@Controller('FeedbackDetails')
export class FeedbackDetailsController {
  constructor(private readonly usersService: FeedbackDetailsService) {}

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':mactph')
  findOne(@Param('mactph') mactph: string) {
    return this.usersService.getById(mactph);
  }
}
