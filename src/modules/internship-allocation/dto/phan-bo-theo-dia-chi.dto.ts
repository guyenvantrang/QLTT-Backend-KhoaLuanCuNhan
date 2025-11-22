import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsString, ValidateNested } from "class-validator";

export class StudentPayload {
    @ApiProperty()
    @IsString()
    masv: string;

    @ApiProperty()
    @IsString()
    diachi: string;

    @ApiProperty()
    @IsNumber()
    lat: number;

    @ApiProperty()
    @IsNumber()
    long: number;
}

export class CompanyPayload {
    @ApiProperty()
    @IsString()
    macongty: string;

    @ApiProperty()
    @IsString()
    diachi: string;

    @ApiProperty()
    @IsNumber()
    soluong: number;

    @ApiProperty()
    @IsNumber()
    lat: number;

    @ApiProperty()
    @IsNumber()
    long: number;
}
export class AllocationRequestDto {
    @ApiProperty({ type: [StudentPayload] })
    @ValidateNested({ each: true })
    @Type(() => StudentPayload)
    students: StudentPayload[];

    @ApiProperty({ type: [CompanyPayload] })
    @ValidateNested({ each: true })
    @Type(() => CompanyPayload)
    companies: CompanyPayload[];
}
