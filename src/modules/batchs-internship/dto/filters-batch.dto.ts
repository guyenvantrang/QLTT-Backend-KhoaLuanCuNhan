import { IsOptional, IsString, IsDateString, IsInt, Min, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class FilterBatchDto {
  @ApiPropertyOptional({ description: 'Creation date => Example : 2025-11-09T14:30:28.111Z' })
  @IsOptional()
  @IsDateString()
  ngaylap?: string;

  @ApiPropertyOptional({ description: 'Implementation time => Example : 2025-11-09T14:30:28.111Z' })
  @IsOptional()
  @IsDateString()
  thoigiantrienkhai?: string;

  @ApiPropertyOptional({ description: 'End time => Example : 2025-11-09T14:30:28.111Z' })
  @IsOptional()
  @IsDateString()
  thoigianketthuc?: string;

  @ApiPropertyOptional({ description: 'number of registrations => ( > value) ' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  soluongdangky?: number;

  @ApiPropertyOptional({ description: 'Status (0/1)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  trangthai?: number;

  @ApiPropertyOptional({ description: 'Note' })
  @IsOptional()
  @IsString()
  ghitru?: string;
}
