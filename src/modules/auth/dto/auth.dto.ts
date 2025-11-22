import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class ChucVuDto {
  @IsOptional()
  @IsString()
  machucvu?: string;

  @IsOptional()
  @IsString()
  tenchucvu?: string;

  @IsOptional()
  @IsString()
  mota?: string;

  @IsOptional()
  @IsString()
  ngaytao?: string;
}

export class NguoiDungDto {
  @IsOptional()
  @IsString()
  manguoidung?: string;

  @IsOptional()
  @IsString()
  machucvu?: string;

  @IsOptional()
  @IsString()
  tennguoidung?: string;

  @IsOptional()
  @IsString()
  taikhoan?: string;

  @IsOptional()
  @IsString()
  matkhau?: string;
}

export class TrangWebDto {
  @IsOptional()
  @IsString()
  matrang?: string;

  @IsOptional()
  @IsString()
  tentrang?: string;

  @IsOptional()
  @IsString()
  mota?: string;

  @IsOptional()
  @IsString()
  diachitruycap?: string;
}

export class ChucNangDto {
  @IsOptional()
  @IsString()
  machucnang?: string;

  @IsOptional()
  @IsString()
  tenchucnang?: string;

  @IsOptional()
  @IsString()
  mota?: string;

  @IsOptional()
  @IsString()
  matrang?: string;

  @IsOptional()
  @IsString()
  matruycap?: string;
}

export class NhomQuyenDto {
  @IsOptional()
  @IsString()
  manhomquyen?: string;

  @IsOptional()
  @IsString()
  tennhom?: string;

  @IsOptional()
  @IsString()
  mota?: string;
}

export class ChiTietNhomQuyenDto {
  @IsString()
  manguoidung: string;

  @IsString()
  manhomquyen: string;

  @IsString()
  machucnang: string;

  @IsString()
  matrang: string;

  @IsOptional()
  @IsBoolean()
  xem?: boolean;

  @IsOptional()
  @IsBoolean()
  them?: boolean;

  @IsOptional()
  @IsBoolean()
  sua?: boolean;

  @IsOptional()
  @IsBoolean()
  xoa?: boolean;
}

// DTO tổng hợp để nhận dữ liệu đa mục tiêu
export class ManageDto {
  @IsOptional()
  chucvu?: ChucVuDto;

  @IsOptional()
  nguoidung?: NguoiDungDto;

  @IsOptional()
  trangweb?: TrangWebDto;

  @IsOptional()
  chucnang?: ChucNangDto;

  @IsOptional()
  nhomquyen?: NhomQuyenDto;

  @IsOptional()
  chitietnhomquyen?: ChiTietNhomQuyenDto;
}
