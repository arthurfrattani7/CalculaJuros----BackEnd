import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserRequestBodyDTO {
  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ description: 'Mínimo de 8 caracteres.' })
  password: string;
}
