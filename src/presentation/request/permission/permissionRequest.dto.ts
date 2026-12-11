import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreatePermissionRequestBodyDTO {
  @ApiProperty({
    description: "Código da permissão, em minúsculas.",
    example: "contract.manage",
  })
  name: string;

  @ApiPropertyOptional({ example: "Controle dos contratos" })
  description?: string;
}
