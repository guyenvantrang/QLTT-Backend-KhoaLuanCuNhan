import { IsString, IsOptional, IsDateString, IsInt, IsPositive } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReportDocument {
    @ApiProperty({ description: 'Internship batch ID' })
    @IsString()
    madot: string;

    @ApiProperty({ description: 'Student ID' })
    @IsString({ each: true })
    masv: string[];

    @ApiProperty({ description: 'Student ID' })
    @IsString()
    hanbaocao: Date;
}
