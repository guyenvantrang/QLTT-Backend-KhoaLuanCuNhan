import { IsString, IsOptional, IsDateString, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRegisterInternshipDto {
  @ApiProperty({ description: 'Student ID' })
  @IsString()
  masv: string;

  @ApiProperty({ description: 'Internship batch ID' })
  @IsString()
  madot: string;
}
