import { ApiProperty } from "@nestjs/swagger";

export class PermissionGroupDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true, type: String })
  description?: string | null;

  @ApiProperty({ type: [String] })
  permissions: string[];
}
