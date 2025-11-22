import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { BatchsInternshipService } from './batchs-internship.service';
import { CreateBatchDto } from "./dto/create-batch.dto";
import { UpdateBatchDto } from "./dto/update-batch.dto";
import { FilterBatchDto } from "./dto/filters-batch.dto";
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Batchs Internship')
@Controller('batchsinternship')
export class BatchsInternshipController {
  constructor(private readonly usersService: BatchsInternshipService) { }

  // GET all internship batches
  @ApiOperation({ summary: 'Get a list of all internship batches' })
  @Get('get-all-data/:page/:limit')
  findAll(@Param('page') page: number, @Param('limit') limit: number) {
    return this.usersService.getAll(page, limit);
  }

  // GET internship batch by code
  @ApiOperation({ summary: 'Get internship batch information by batch code' })
  @Get('get-data-by-id-and-name')
  getByIdAndName(@Query('madot') madot?: string, @Query('tendot') tendot?: string) {
    return this.usersService.getByIdAndName(madot, tendot);
  }

  // GET internship batch by code
  @ApiOperation({ summary: 'Get internship batch information by batch code' })
  @Get('get-data-by-status/:status')
  getByStatus(@Param('status') status: number) {
    return this.usersService.getByStatus(status);
  }

  // GET internship batch by code
  @ApiOperation({ summary: 'Get internship batch information by batch code' })
  @Get('get-data-by-id/:madot')
  findOne(@Param('madot') madot: string) {
    return this.usersService.getById(madot);
  }

  // POST create new internship batch
  @ApiOperation({ summary: 'Create a new internship batch' })
  @Post('create-new-data')
  create(@Body() dto: CreateBatchDto) {
    return this.usersService.create(dto);
  }

  // PATCH update internship batch
  @ApiOperation({ summary: 'Update internship batch information by batch code' })
  @Patch('update-data/:madot')
  update(@Param('madot') madot: string, @Body() dto: UpdateBatchDto) {
    return this.usersService.update(madot, dto);
  }

  // DELETE internship batch
  @ApiOperation({ summary: 'Delete an internship batch by batch code' })
  @Delete('delete-data/:madot')
  remove(@Param('madot') madot: string) {
    return this.usersService.remove(madot);
  }

  // GET filter internship batches
  @ApiOperation({ summary: 'Filter internship batches by criteria (creation date, start/end date, registered quantity, status, notes)' })
  @Get('filter')
  filter(@Query() dto: FilterBatchDto) {
    return this.usersService.filter(dto);
  }

  // GET filter internship batches
  @ApiOperation({ summary: 'Filter internship batches by criteria (creation date, start/end date, registered quantity, status, notes)' })
  @Get('thongke/:madot')
  thongke(@Param('madot') madot: string) {
    return this.usersService.thongke(madot);
  }

  @Get('get-by-year')
  getByCurrentYear() {
    return this.usersService.layCacDotTrongNamHienTai();
  }

}
