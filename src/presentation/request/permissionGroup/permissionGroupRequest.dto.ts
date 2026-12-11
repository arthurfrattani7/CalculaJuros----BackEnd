import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreatePermissionGroupRequestBodyDTO {
  @ApiProperty({ example: "Financeiro" })
  name: string;

  @ApiPropertyOptional({ example: "Só acessa os clientes" })
  description?: string;

  @ApiProperty({
    type: [String],
    description: "Nomes das permissões do grupo.",
    example: ["customer.manage"],
  })
  permissions: string[];
}

export class AddPermissionsRequestBodyDTO {
  @ApiProperty({
    type: [String],
    description: "Nomes das permissões a adicionar ao grupo.",
    example: ["contract.manage"],
  })
  permissions: string[];
}
