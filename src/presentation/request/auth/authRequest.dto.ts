import { ApiProperty } from "@nestjs/swagger";

export class LoginRequestBodyDTO {
  @ApiProperty({ example: "usuario@exemplo.com" })
  email: string;

  @ApiProperty({ example: "senha1234" })
  password: string;
}
