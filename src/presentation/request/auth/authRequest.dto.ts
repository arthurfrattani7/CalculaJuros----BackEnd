import { ApiProperty } from '@nestjs/swagger';

export class LoginRequestBodyDTO {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;
}
