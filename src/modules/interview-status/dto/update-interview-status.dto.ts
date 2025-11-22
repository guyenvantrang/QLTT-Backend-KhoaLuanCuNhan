import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateInterviewStatus {
  @ApiPropertyOptional({ description: 'Vấn đề phát sinh' })
  @IsOptional()
  @IsString()
  vandephatsinh?: string;

  @ApiPropertyOptional({ description: 'Nội dung phát sinh' })
  @IsOptional()
  @IsString()
  noidungphatsinh?: string;

  @ApiPropertyOptional({ description: 'Hướng giải quyết' })
  @IsOptional()
  @IsString()
  huonggiaiquyet?: string;

}
