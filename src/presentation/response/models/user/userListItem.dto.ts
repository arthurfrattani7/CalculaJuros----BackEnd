import { ApiProperty } from "@nestjs/swagger";

export class UserListItemDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ description: "Perfil do usuário: 1 = Admin, 2 = Usuário." })
  role: number;

  @ApiProperty({ description: "false = usuário inativo." })
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;
}
