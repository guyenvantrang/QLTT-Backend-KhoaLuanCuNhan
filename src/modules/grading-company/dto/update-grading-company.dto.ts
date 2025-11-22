import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateCompanyGradesDto {

  @ApiProperty({ description: 'Company name' })
  @IsString()
  macongtychandiem: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  congviecduocgiao: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  tinhhuuichvoicongty: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nanglucchuyenmon: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  tinhthan: string;


  @ApiProperty({ description: 'Company name' })
  @IsString()
  thaido: string;


  @ApiProperty({ description: 'Company name' })
  @IsString()
  chuyencan: string;


  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxettinhthanthaido: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxettrachnhiem: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxettrinhdo: string;

  @ApiProperty({ description: 'Company name' })
  @IsString()
  nhanxetkhac: string;


  @ApiProperty({ description: 'Company name' })
  @Type(() => Number)
  @IsNumber()
  diemchuyenmon?: number;

  @ApiProperty({ description: 'Company name' })
  @Type(() => Number)
  @IsNumber()
  diemchuyencan?: number;
}
