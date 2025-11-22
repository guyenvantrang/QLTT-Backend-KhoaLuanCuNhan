import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateTeacherGradesDto {

  @ApiProperty({ description: 'Company name' })
  @IsString()
  madiem: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxettrinhbay: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxetbaocao: string;

  @ApiProperty({ description: 'Company name' })
  @Type(() => Number)
  @IsNumber()
  diemtrinhbay?: number;

  @ApiProperty({ description: 'Company name' })
  @Type(() => Number)
  @IsNumber()
  diembaocao?: number;
}
