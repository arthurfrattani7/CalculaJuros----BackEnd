import { ApiProperty } from "@nestjs/swagger";

export class RegisterUserRequestBodyDTO {
  @ApiProperty({ example: "Maria Silva" })
  name: string;

  @ApiProperty({ example: "maria@exemplo.com" })
  email: string;

  @ApiProperty({
    description: "Entre 8 e 72 caracteres.",
    example: "senha1234",
  })
  password: string;
}
