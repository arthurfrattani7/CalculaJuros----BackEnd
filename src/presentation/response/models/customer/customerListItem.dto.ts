import { ApiProperty } from "@nestjs/swagger";

export class CustomerListItemDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true, type: String })
  email: string | null;

  @ApiProperty()
  phone: string;

  @ApiProperty({ description: "false = cliente inativo." })
  isActive: boolean;

  @ApiProperty({ description: "Id do usuário dono do cliente." })
  userId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
