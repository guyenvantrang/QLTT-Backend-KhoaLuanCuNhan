import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { FeedbackDetailsService } from './feedback-details.service';
import { ChiTietPhanHoiDto, SuaChiTietPhanHoiDto } from './dto/taochitietphanhoi.dto';

@Controller('FeedbackDetails')
export class FeedbackDetailsController {
  constructor(private readonly feedbackDetailsService: FeedbackDetailsService) {}

  // Lấy tất cả chi tiết phản hồi
  @Get()
  findAll() {
    return this.feedbackDetailsService.getAll();
  }

  // Lấy 1 chi tiết phản hồi theo mã
  @Get(':mactph')
  findOne(@Param('mactph') mactph: string) {
    return this.feedbackDetailsService.getById(mactph);
  }

  // Tạo chi tiết phản hồi
  @Post('create')
  create(@Body() data: ChiTietPhanHoiDto) {
    return this.feedbackDetailsService.taochitietphanhoi(data);
  }

  // Cập nhật chi tiết phản hồi
  @Put('update')
  update(@Body() data: SuaChiTietPhanHoiDto) {
    return this.feedbackDetailsService.capnhatchitietphanhoi(data);
  }

    // Cập nhật chi tiết phản hồi
  @Put('giang-vien-tra-loi-phan-hoi/:mactph/:traloiph')
  giangvientraloiphanhoi(@Param ('mactph') mactph:string ,@Param('traloiph') traloiph:string ) {
    return this.feedbackDetailsService.giangvientraloiphanhoi(mactph,traloiph);
  }

  // Xóa chi tiết phản hồi
  @Delete('delete/:mactph')
  delete(@Param('mactph') mactph: string) {
    return this.feedbackDetailsService.xoachitietphanhoi(mactph);
  }
}
