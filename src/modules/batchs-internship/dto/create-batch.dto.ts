import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsDateString, IsInt } from 'class-validator';

export class CreateBatchDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  tendot?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  ngaylap?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  thoigiantrienkhai?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  thoigianketthuc?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  thoigianketthucdangky?: Date;
  
  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  thoigianketthucchinhsua?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  soluongdangky?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  trangthai?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ghitru?: string;
}
