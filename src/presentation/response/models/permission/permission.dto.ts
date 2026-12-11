import { ApiProperty } from "@nestjs/swagger";

export class PermissionDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true, type: String })
  description?: string | null;
}
