import { IsString, IsOptional, IsEmail, IsInt } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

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
