import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, UploadedFile, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { ReportDocumentsService } from './report-documents.service';
import { ApiBody, ApiConsumes, ApiOperation, ApiParam } from '@nestjs/swagger';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { CreateThongBaoDto, UpdateThongBaoDto } from './dto/thongbao.dto';

@Controller('ReportDocuments')
export class ReportDocumentsController {
  constructor(private readonly usersService: ReportDocumentsService) { }
  @Get('lay-tat-ca-thong-bao')
  Laythongbao() {
    return this.usersService.laythongbao();
  }
  @Get('lay-thong-bao-theo-id/:id')
  findOne_(@Param('id') id: string) {
    return this.usersService.getThongBaoWithFileContent(id);
  }


  @Get('get-all-data')
  findAll() {
    return this.usersService.getAll();
  }

  @Get(':matailieu')
  findOne(@Param('matailieu') id: string) {
    return this.usersService.getById(id);
  }


  @ApiOperation({ summary: 'Nộp tài liệu báo cáo' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary', description: 'File chứng minh' },
      },
      required: ['file'],
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './public/report-files',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @Patch('submit-report-document/:matailieu')
  async SubmitReport(
    @Param('matailieu') matailieu: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.usersService.SubmitReport(matailieu, file,
    );
  }

  @Put('huy-nop-bai:matailieu')
  removeFileRecord(@Param('matailieu') matailieu: string) {
    return this.usersService.removeFileRecord(matailieu);
  }
  @ApiOperation({ summary: 'Thay đổi hạn nộp bài ( 2025-11-11T17:34:46.484Z )' })
  @Put('gia-han-nop-thu-cong:matailieu/:hanbaocao')
  UpdateDealine(@Param('matailieu') matailieu: string, @Param('hanbaocao') hanbaocao: Date) {
    return this.usersService.update(matailieu, hanbaocao);
  }







  @Delete('xoa-thong-bao/:mathongbao')
  @ApiOperation({ summary: 'Xóa thông báo và file liên quan' })
  @ApiParam({ name: 'mathongbao', description: 'Mã thông báo cần xóa' })
  async delete(@Param('mathongbao') mathongbao: string) {
    return this.usersService.deleteThongBao(mathongbao);
  }

  @Post('create')
  @ApiOperation({ summary: 'Tạo thông báo (2 file optional)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        filetailieu: { type: 'string', format: 'binary', description: 'File tài liệu' },
        filecongvan: { type: 'string', format: 'binary', description: 'File công văn' },
        tieude: { type: 'string', description: 'Tiêu đề thông báo' },
        noidung: { type: 'string', description: 'Nội dung thông báo' },
      },
      required: ['tieude', 'noidung'],
    },
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'filetailieu', maxCount: 1 },
        { name: 'filecongvan', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: join(process.cwd(), 'public', 'thongbao'),
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
          },
        }),
        limits: { fileSize: 10 * 1024 * 1024 },
      },
    ),
  )
  async create(
    @UploadedFiles()
    files: { filetailieu?: Express.Multer.File[]; filecongvan?: Express.Multer.File[] },
    @Body() data: { tieude: string; noidung: string },
  ) {
    const filetailieu = files.filetailieu ? files.filetailieu[0] : undefined;
    const filecongvan = files.filecongvan ? files.filecongvan[0] : undefined;

    const result = await this.usersService.create_(filetailieu, filecongvan, data);
    return result;
  }



  @Patch(':id')
  update(@Param('id') id: string, @Body() updateThongBaoDto: UpdateThongBaoDto) {
    return this.usersService.update_(id, updateThongBaoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove_(id);
  }

  @Get('search')
  search(@Query('keyword') keyword: string) {
    return this.usersService.search(keyword);
  }

  @Get('filter')
  filter(@Query('ngaytao') ngaytao: string) {
    return this.usersService.filterByNgay(ngaytao);
  }
}
