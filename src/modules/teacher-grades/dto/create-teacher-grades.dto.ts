import { IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTeacherGradesDto {
  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxettrinhbay: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxetbaocao: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  diemtrinhbay: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  diembaocao: string;
}
