import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePermissionGroupRequestBodyDTO {
  @ApiProperty()
  name: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiProperty({ type: [String], description: 'Nomes das permissões do grupo (ex.: customer.manage).' })
  permissions: string[];
}

export class AddPermissionsRequestBodyDTO {
  @ApiProperty({ type: [String], description: 'Nomes das permissões a adicionar ao grupo (ex.: contract.manage).' })
  permissions: string[];
}
