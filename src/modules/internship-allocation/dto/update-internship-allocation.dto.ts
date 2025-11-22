import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateIntershipAllocationDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  madotphanbo: string;

  @ApiPropertyOptional({ description: 'Company address' })
  @IsOptional()
  @IsString()
  madot?: string;
  
  @ApiPropertyOptional({ description: 'Representative of the company' })
  @IsOptional()
  @IsString()
  mota?: string;
}
