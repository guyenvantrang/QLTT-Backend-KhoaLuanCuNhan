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
  trangtruycap?: string;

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

export class ChiTietNhomQuyenNguoiDungDto {
  @IsString()
  manguoidung: string;

  @IsString()
  manhomquyen: string;

}

export class ChiTietNhomQuyenChucNangDto {
  @IsString()
  machucnang: string;

  @IsString()
  manhomquyen: string;

}

