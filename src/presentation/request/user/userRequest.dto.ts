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

export class EditUserRequestBodyDTO {
  @ApiProperty({ example: "Maria Silva" })
  name: string;

  @ApiProperty({ example: "maria@exemplo.com" })
  email: string;
}

export class ChangeUserRoleRequestBodyDTO {
  @ApiProperty({
    description: "Perfil do usuário: 1 = Admin, 2 = Usuário.",
    enum: [1, 2],
    example: 2,
  })
  role: number;
}

export class ChangePasswordRequestBodyDTO {
  @ApiProperty({ example: "senha1234" })
  currentPassword: string;

  @ApiProperty({
    description: "Entre 8 e 72 caracteres e diferente da senha atual.",
    example: "novaSenha5678",
  })
  newPassword: string;
}
