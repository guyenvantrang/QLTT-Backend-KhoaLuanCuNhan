import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ChiTietPhanHoiDto {

  @ApiPropertyOptional({ description: 'Company address' })
  @IsOptional()
  @IsString()
  maphanhoi?: string;

  @ApiPropertyOptional({ description: 'Tax code of the company' })
  @IsOptional()
  @IsString()
  tieude?: string;

  @ApiPropertyOptional({ description: 'Representative of the company' })
  @IsOptional()
  @IsString()
  noidungph?: string;

  @ApiPropertyOptional({ description: 'Phone number of the company' })
  @IsOptional()
  @IsString()
  traloiph?: string;
}

export class SuaChiTietPhanHoiDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  mactph: string;

  @ApiPropertyOptional({ description: 'Company address' })
  @IsOptional()
  @IsString()
  maphanhoi?: string;

  @ApiPropertyOptional({ description: 'Tax code of the company' })
  @IsOptional()
  @IsString()
  tieude?: string;

  @ApiPropertyOptional({ description: 'Representative of the company' })
  @IsOptional()
  @IsString()
  noidungph?: string;

  @ApiPropertyOptional({ description: 'Phone number of the company' })
  @IsOptional()
  @IsString()
  traloiph?: string;
}
