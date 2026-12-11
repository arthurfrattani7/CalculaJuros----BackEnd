import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePermissionRequestBodyDTO {
  @ApiProperty({ description: 'Código da permissão, em minúsculas (ex.: customer.manage).' })
  name: string;

  @ApiPropertyOptional()
  description?: string;
}
