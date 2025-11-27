import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCompanyDto {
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
}
