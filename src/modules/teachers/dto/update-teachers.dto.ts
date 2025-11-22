// src/modules/teachers/dto/filter-teacher.dto.ts
import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTeacherDto {
  @ApiPropertyOptional({ description: 'Teacher code' })
  @IsOptional()
  @IsString()
  magiangvien?: string;

  @ApiPropertyOptional({ description: 'Teacher name' })
  @IsOptional()
  @IsString()
  tengiangvien?: string;

  @ApiPropertyOptional({ description: 'Email' })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional({ description: 'Phone number' })
  @IsOptional()
  @IsString()
  sdt?: string;

  @ApiPropertyOptional({ description: 'Phone number' })
  @IsOptional()
  @IsString()
  trangthai?: string;
}
