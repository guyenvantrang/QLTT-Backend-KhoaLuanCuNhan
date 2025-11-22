import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProgressReportDetailDto {

  @ApiProperty({ description: 'Company name' })
  @IsString()
  mabaocao: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  machitiet: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  congviecduocgiao: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  noidunghoanthanh: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  khokhan: string;
}
