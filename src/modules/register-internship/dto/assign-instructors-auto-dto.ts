import { IsString, IsOptional, IsDateString, IsInt, IsPositive } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AssignInstructorsAuto {
    @ApiProperty({ description: 'Số lượng sinh viên' })
    @IsInt()
    soluongsv: number;

    @ApiProperty({ description: 'Student ID' })
    @IsString({ each: true })
    masv: string[];

    @ApiProperty({ description: 'Internship batch ID' })
    @IsString({ each: true })
    magiangvien: string[];
}
