// src/modules/students/dto/filter-student.dto.ts
import { IsOptional, IsString, IsDateString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class FilterStudentDto {
  @ApiPropertyOptional({ description: 'Student code' })
  @IsOptional()
  @IsString()
  masv?: string;

  @ApiPropertyOptional({ description: 'Student name' })
  @IsOptional()
  @IsString()
  hoten?: string;

  @ApiPropertyOptional({ description: 'Email' })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional({ description: 'Date of birth' })
  @IsOptional()
  @IsDateString()
  ngaysinh?: string;
}
