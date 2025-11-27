import { IsString, IsOptional, IsEmail, IsInt, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateAllocationDetailDto {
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
    masv?: string[];

}
export class LecturerDto {
  @ApiProperty({ description: 'Mã giảng viên' })
  @IsString()
  magiangvien: string;

  @ApiProperty({ description: 'Danh sách mã công ty giảng viên phụ trách', type: [String] })
  @IsArray()
  @IsString({ each: true })
  listCongTy: string[];
}

export class StudentDto {
  @ApiProperty({ description: 'Mã sinh viên' })
  @IsString()
  masv: string;

  @ApiProperty({ description: 'Mã công ty sinh viên đăng ký' })
  @IsString()
  macongty: string;
}

export class AllocateRequestDto {
  @ApiProperty({ description: 'Danh sách giảng viên', type: [LecturerDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LecturerDto)
  lecturers: LecturerDto[];

  @ApiProperty({ description: 'Danh sách sinh viên', type: [StudentDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StudentDto)
  students: StudentDto[];

  @ApiProperty({ description: 'Mã đợt phân bố' })
  @IsString()
  madot: string;

  @ApiProperty({ description: 'Mã đợt phân bố chi tiết' })
  @IsString()
  madotphanbo: string;
}