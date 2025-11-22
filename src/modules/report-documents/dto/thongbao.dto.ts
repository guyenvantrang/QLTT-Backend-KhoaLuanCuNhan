// DTO cho Create
import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateThongBaoDto {
  @IsString()
  tieude?: string;

  @IsString()
  noidung?: string;

  @IsOptional()
  @IsDateString()
  ngaytao?: string; // Tự động tạo nếu không có
}

// DTO cho Update (tương tự, nhưng optional hết)
export class UpdateThongBaoDto {
  @IsOptional()
  @IsString()
  tieude?: string;

  @IsOptional()
  @IsString()
  noidung?: string;

  @IsOptional()
  @IsDateString()
  ngaytao?: string;
}