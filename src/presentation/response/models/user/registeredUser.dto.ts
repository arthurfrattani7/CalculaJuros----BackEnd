import { ApiProperty } from "@nestjs/swagger";

export class RegisteredUserDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;
}
