import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your_secret',
    });
  }

  async validate(payload: any) {
    // Nếu là sinh viên (giữ nguyên code cũ)
    if (payload.masv) {
      return {
        masv: payload.masv,
        role: payload.role ?? 'student'
      };
    }

    // Nếu là giảng viên
    if (payload.magv) {
      return {
        magv: payload.magv,
        role: payload.role ?? 'teacher'
      };
    }

    // Nếu token không hợp lệ
    return null;
  }

}
