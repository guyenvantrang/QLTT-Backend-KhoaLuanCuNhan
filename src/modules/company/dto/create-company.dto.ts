import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateCompanyDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  tencongty: string;

  @ApiPropertyOptional({ description: 'Company address' })
  @IsOptional()
  @IsString()
  diachi?: string;

  @ApiPropertyOptional({ description: 'Tax code of the company' })
  @IsOptional()
  @IsString()
  masothue?: string;

  @ApiPropertyOptional({ description: 'Representative of the company' })
  @IsOptional()
  @IsString()
  nguoidaidien?: string;

  @ApiPropertyOptional({ description: 'Email of the company' })
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  email?: string;

  @ApiPropertyOptional({ description: 'Phone number of the company' })
  @IsOptional()
  @IsString()
  sdt?: string;

  @ApiPropertyOptional({ description: 'Company category/type' })
  @IsOptional()
  @IsString()
  phanloai?: string;

  @ApiPropertyOptional({ description: 'Company category/type' })
  @IsOptional()
  @IsString()
  hoatdong?: string;

  @ApiPropertyOptional({ description: 'Company category/type' })
  @IsOptional()
  @IsString()
  linhvuc?: string;

  @ApiPropertyOptional({ description: 'Latitude of company', type: Number })
  @IsOptional()
  @Type(() => Number) // Chuyển string -> number khi nhận từ request
  @IsNumber({}, { message: 'lat must be a number' })
  lat?: number;

  @ApiPropertyOptional({ description: 'Longitude of company', type: Number })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'long must be a number' })
  long?: number;
}
