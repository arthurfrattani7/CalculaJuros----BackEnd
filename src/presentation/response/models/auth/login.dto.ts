import { ApiProperty } from "@nestjs/swagger";

export class LoggedUserDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ description: "Nome do grupo de permissão." })
  group: string;

  @ApiProperty({
    type: [String],
    description: "Permissões do grupo (ex.: user.manage).",
  })
  permissions: string[];
}

export class LoginResponseDto {
  @ApiProperty({ description: "Token de sessão (Bearer)." })
  token: string;

  @ApiProperty({ type: LoggedUserDto })
  user: LoggedUserDto;
}
