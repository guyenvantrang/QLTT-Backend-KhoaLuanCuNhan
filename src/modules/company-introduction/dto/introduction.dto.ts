import { IsString, IsOptional, IsEmail, ValidateNested } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCompanyDto } from "./../../company/dto/create-company.dto"
import { CreateCompanyUntroductionDto } from "./create-company-introductions.dto"
import { Type } from 'class-transformer';

export class CompanyUntroductionDto {
  @ApiProperty({ description: 'Flag: 0 = no company, 1 = create new company' })
 
   @ApiProperty({ type: () => CreateCompanyDto })
   @ValidateNested()
   @Type(() => CreateCompanyDto)
   CTTT: CreateCompanyDto;
 
   @ApiPropertyOptional({ type: () => CreateCompanyUntroductionDto })
   @ValidateNested()
   @Type(() => CreateCompanyUntroductionDto)
   GTCT?: CreateCompanyUntroductionDto;
}
