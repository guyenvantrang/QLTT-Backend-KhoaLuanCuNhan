import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatProgressReportDetailDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  mabaocao: string;
}
