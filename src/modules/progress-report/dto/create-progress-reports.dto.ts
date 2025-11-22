import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatProgressReportDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  mota: string;
}
