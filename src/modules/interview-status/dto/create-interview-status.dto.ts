import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInterviewStatus {
  @ApiPropertyOptional({ description: 'Mã đợt phân bố ' })
  @IsOptional()
  @IsString()
  madot?: string;

  @ApiPropertyOptional({ description: 'Mã đợt phân bố ' })
  @IsOptional()
  @IsString()
  madotphanbo?: string;

  @ApiPropertyOptional({ description: 'Mã công ty phân bố' })
  @IsOptional()
  @IsString()
  macongty?: string;

  @ApiPropertyOptional({ description: 'Mã sinh viên' })
  @IsOptional()
  @IsString({ each: true })
  masv?: string;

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
