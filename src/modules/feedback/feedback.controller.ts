import { Controller, Get, Param } from '@nestjs/common';
import { FeedbackService } from './feedback.service';

@Controller('Feedback')
export class FeedbackController {
  constructor(private readonly usersService: FeedbackService) {}

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':maphanhoi')
  findOne(@Param('maphanhoi') maphanhoi: string) {
    return this.usersService.getById(maphanhoi);
  }
}
