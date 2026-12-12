import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateCustomerRequestBodyDTO {
  @ApiProperty({ example: "João Pereira" })
  name: string;

  @ApiPropertyOptional({ example: "joao@exemplo.com", nullable: true })
  email?: string | null;

  @ApiProperty({ example: "(11) 91234-5678" })
  phone: string;
}

export class EditCustomerRequestBodyDTO {
  @ApiProperty({ example: "João Pereira" })
  name: string;

  @ApiPropertyOptional({
    example: "joao@exemplo.com",
    nullable: true,
    description: "Omitido, vazio ou null remove o e-mail do cliente.",
  })
  email?: string | null;

  @ApiProperty({ example: "(11) 91234-5678" })
  phone: string;
}
