import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateFeedbackDto {

  @ApiProperty({ description: 'Company name' })
  @IsString()
  maphanhoi: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  tieude: string;
}
