import { ValidateIf, ValidateNested, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateRegisterInternshipDto } from './create-register-internship.dto';
import { CreateCompanyDto } from './../../company/dto/create-company.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterInternshipBodyDto {
  @ApiProperty({ description: 'Flag: 0 = no company, 1 = create new company' })
  @IsInt()
  flag: number;

  @ApiProperty({ type: () => CreateRegisterInternshipDto })
  @ValidateNested()
  @Type(() => CreateRegisterInternshipDto)
  dataDKTT: CreateRegisterInternshipDto;

  @ApiPropertyOptional({ type: () => CreateCompanyDto })
  @ValidateIf(o => o.flag === 1) // chỉ validate nếu flag = 1
  @ValidateNested()
  @Type(() => CreateCompanyDto)
  dataCTTT?: CreateCompanyDto;
}
