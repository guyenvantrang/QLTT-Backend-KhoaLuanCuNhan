import { Controller, Get, Post, Patch, Delete, Body, Param, Query, Res } from '@nestjs/common';
import { InternshipAllocationsService } from './internship-allocations.service';
import { CreateIntershipAllocationDto } from './dto/create-internship-allocation.dto';
import { UpdateIntershipAllocationDto } from './dto/update-internship-allocation.dto';
import { ApiTags, ApiOperation, ApiPropertyOptional } from '@nestjs/swagger';
import { AllocationRequestDto } from './dto/phan-bo-theo-dia-chi.dto';
import { basename, join } from 'path';
import type { Response } from "express";
import type { FastifyReply } from "fastify";
import { existsSync, readFileSync } from 'fs';

@ApiTags('Internship Allocations')
@Controller('internship-allocation')
export class InternshipAllocationsController {
  constructor(private readonly allocationService: InternshipAllocationsService) { }

  // GET all allocations
  @ApiOperation({ summary: 'Get all internship allocations' })
  @Get('get-all/:madot')
  getAll(@Param('madot') madot: string) {
    return this.allocationService.getAll(madot);
  }

  // GET allocation by ID
  @ApiOperation({ summary: 'Get internship allocation by ID' })
  @Get('get-by-id/:madotphanbo')
  getById(@Param('madotphanbo') madotphanbo: string) {
    return this.allocationService.getById(madotphanbo);
  }

  // GET allocation by ID
  @ApiOperation({ summary: 'Get internship allocation by ID' })
  @Get('lay-danh-sach-theo-sinh-vien/:masv/:madot')
  laydanhsachtheosinhvien(@Param('masv') masv: string, @Param('madot') madot: string) {
    return this.allocationService.layDanhSachTheoSinhVien(masv, madot);
  }


  // CREATE new allocation
  @ApiOperation({ summary: 'Create a new internship allocation' })
  @Post('create')
  create(@Body() dto: CreateIntershipAllocationDto) {
    return this.allocationService.create(dto);
  }

  // UPDATE allocation
  @ApiOperation({ summary: 'Update internship allocation by ID' })
  @Patch('update')
  update(
    @Body() dto: UpdateIntershipAllocationDto
  ) {
    return this.allocationService.update(dto);
  }

  // DELETE allocation
  @ApiOperation({ summary: 'Delete internship allocation by ID' })
  @Delete('delete/:madotphanbo')
  remove(@Param('madotphanbo') madotphanbo: string) {
    return this.allocationService.remove(madotphanbo);
  }

  // SEARCH allocations by code, dot, or description
  @ApiOperation({ summary: 'Search internship allocations by keyword' })
  @Get('search/:keyword')
  search(@Param('keyword') keyword: string) {
    return this.allocationService.searchByNameOrCode(keyword);
  }




  @Post('xac-nhan-rot/:madot/:masv')
  async xacNhanRot(
    @Param('madot') madot: string,
    @Param('masv') masv: string,
  ) {
    const result = await this.allocationService.xacnhanrotvinhvien(madot, masv);
    return result; // { result: 'oke' } hoặc { result: 'no' }
  }

  /**
   * Chuyển sinh viên sang đợt phân bổ mới
   */
  @Post('chuyen-dot-moi/:madot/:masv')
  async chuyenDotMoi(
    @Param('madot') madot: string,
    @Param('masv') masv: string,
  ) {
    const result = await this.allocationService.chuyendotphanbomoi(madot, masv);
    return result; // { result: 'oke' } hoặc { result: 'no' }
  }

  /**
   * Trả lời phản hồi tình trạng sinh viên
   */
  
  @Patch('tra-loi-phan-hoi/:madot/:masv/:madotphanbo/:matinhtrang')
  async traLoiPhanHoi(
      @Param('madot') madot: string,
      @Param('masv') masv: string,
      @Param('madotphanbo') madotphanbo: string,
      @Param('matinhtrang') matinhtrang: string,
     @Body() body: { huonggiaiquyet: string },

  ) {
    const { huonggiaiquyet } = body; 
    const result = await this.allocationService.traloiphanhoi(
      madot,
      masv,
      madotphanbo,
      matinhtrang,
      huonggiaiquyet,
    );
    return result; // { result: 'oke' }
  }

  @Post("allocate")
  allocate(@Body() payload: AllocationRequestDto) {
    return this.allocationService.allocateStudents(payload.students, payload.companies);
  }

  @Get("view")
  async viewPdf(@Query("path") filePath: string, @Res() res: Response) {
    try {
      if (!filePath) {
        return res.status(400).send("Missing file path");
      }

      // Lấy file name từ đường dẫn fullPath
      const fileName = basename(filePath); // file-1763190731391-721669946.pdf

      // Đường dẫn tuyệt đối tới file trong thư mục ./public/proof-file
      const fullPath = join(process.cwd(), 'public', 'proof-file', fileName);

      if (!existsSync(fullPath)) {
        return res.status(404).send("File not found");
      }

      const fileBuffer = readFileSync(fullPath);

      res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
      });

      return res.send(fileBuffer);
    } catch (err) {
      console.error(err);
      return res.status(500).send("Server error");
    }
  }
}
