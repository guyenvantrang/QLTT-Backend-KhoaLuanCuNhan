import { IsString, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateTeacherGradesDto {

  @ApiProperty()
  @IsString()
  madiem: string;

  @ApiProperty()
  @IsString()
  nhanxettrinhbay: string;

  @ApiProperty()
  @IsString()
  nhanxetbaocao: string;

  // Các cột điểm bổ sung
  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  muctieuthuctap?: number;            // 0.75

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  gioithieudonvi?: number;            // 0.75

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  vitricongviec?: number;             // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  vandungkienthuc?: number;           // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  phuongphapthuchien?: number;        // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  yeucaocongviec?: number;            // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  baocaothuctap?: number;             // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  thuyettrinh?: number;               // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  traloicauhoi?: number;              // 0.5

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  ythuckyluat?: number;               // 2.0

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  kienthucthuctien?: number;          // 3.0
}
