import { ApiProperty } from "@nestjs/swagger";

export class CreateCustomerRequestBodyDTO {
  @ApiProperty({ example: "João Pereira" })
  name: string;

  @ApiProperty({ example: "joao@exemplo.com" })
  email: string;

  @ApiProperty({ example: "(11) 91234-5678" })
  phone: string;
}

export class EditCustomerRequestBodyDTO {
  @ApiProperty({ example: "João Pereira" })
  name: string;

  @ApiProperty({ example: "joao@exemplo.com" })
  email: string;

  @ApiProperty({ example: "(11) 91234-5678" })
  phone: string;
}
