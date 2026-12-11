import { ApiProperty } from "@nestjs/swagger";

export class LoggedUserDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ description: "Perfil do usuário: 1 = Admin, 2 = Usuário." })
  role: number;
}

export class LoginResponseDto {
  @ApiProperty({ description: "Token de sessão (Bearer)." })
  token: string;

  @ApiProperty({ type: LoggedUserDto })
  user: LoggedUserDto;
}
