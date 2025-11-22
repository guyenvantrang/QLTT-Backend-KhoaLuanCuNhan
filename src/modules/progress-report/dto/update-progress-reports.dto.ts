import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProgressReportDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  mabaocao: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  mota: string;
}
