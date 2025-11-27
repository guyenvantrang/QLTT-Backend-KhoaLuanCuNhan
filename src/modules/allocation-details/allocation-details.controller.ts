import { Body, Controller, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { AllocationDetailsService } from './allocation-details.service';
import { ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { AllocateRequestDto, CreateAllocationDetailDto } from "./dto/create-allocation-detail.dto"
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('AllocationDetails')
export class AllocationDetailsController {
  constructor(private readonly usersService: AllocationDetailsService) { }

  @Get()
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':id')
  findOne(@Param('madotphanbo') madotphanbo: string, @Param('macongty') macongty: string, @Param('masv') masv: string, @Param('madot') madot: string) {
    return this.usersService.getById(madot, madotphanbo, macongty, masv);
  }
  @ApiOperation({ summary: 'Phân bố sinh viên' })
  @Post('phan-bosinh-vien')
  create(@Body() dto: CreateAllocationDetailDto) {
    return this.usersService.Allocation(dto);
  }


  @ApiOperation({ summary: 'Xác nhận phỏng vấn sinh viên' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        ketquapv: { type: 'string', description: 'Kết quả phỏng vấn' },
        file: { type: 'string', format: 'binary', description: 'File chứng minh' },
      },
      required: ['ketquapv', 'file'],
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './public/proof-file',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @Patch('interview-confirmation/:madot/:madotphanbo/:macongty/:masv')
  async interviewConfirmation(
    @Param('madot') madot: string,
    @Param('madotphanbo') madotphanbo: string,
    @Param('macongty') macongty: string,
    @Param('masv') masv: string,
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const ketquapv = body.ketquapv ?? null;
    return this.usersService.InterviewConfirmation(
      madot, madotphanbo, masv, macongty, ketquapv, file,
    );
  }
  @Post('allocate-by-lecturer')
  async allocateByLecturer(@Body() body: AllocateRequestDto) {
    return this.usersService.allocateByLecturer(body);
  }

}
