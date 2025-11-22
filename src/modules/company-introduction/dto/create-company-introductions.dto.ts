import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompanyUntroductionDto {
  @ApiPropertyOptional({ description: 'id teacher' })
  @IsOptional()
  @IsString()
  magiangvien?: string;

  @ApiPropertyOptional({ description: 'Company category/type' })
  @IsOptional()
  @IsString()
  ngaydexuat?: Date;

  @ApiPropertyOptional({ description: 'id teacher' })
  @IsOptional()
  @IsString()
  mota?: string;
}
