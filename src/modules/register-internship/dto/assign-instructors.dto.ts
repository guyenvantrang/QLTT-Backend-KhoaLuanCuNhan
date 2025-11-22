import { IsString, IsOptional, IsDateString, IsInt, IsPositive } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AssignInstructors {
    @ApiProperty({ description: 'Số lượng sinh viên' })
    @IsInt()
    soluongsv: number;

    @ApiProperty({ description: 'Internship batch ID' })
    @IsString()
    madot: string;

    @ApiProperty({ description: 'Internship batch ID' })
    @IsString()
    magiangvien: string;

    @ApiProperty({ description: 'Student ID' })
    @IsString({ each: true })
    masv: string[];

}
