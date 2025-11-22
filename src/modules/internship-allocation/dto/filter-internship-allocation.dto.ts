import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterIntershipAllocationDto {
  @ApiPropertyOptional({ description: 'Filter by company category/type' })
  @IsOptional()
  @IsString()
  phanloai?: string;
}
