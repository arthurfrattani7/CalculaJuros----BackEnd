import { ConflictException, Injectable } from "@nestjs/common";
import { PermissionModel } from "data/entity/permissionModel";
import { PermissionDomain } from "domain/services/permission.domain";
import { PermissionDto } from "presentation/response/models/permission/permission.dto";
import { mapPermissionToDto } from "../mapping/permission.mapping";

@Injectable()
export class PermissionApplication {
  constructor(private readonly permissionDomain: PermissionDomain) {}

  async create(
    name: string,
    description: string | null | undefined,
  ): Promise<PermissionDto> {
    const existingPermission =
      await this.permissionDomain.getPermissionByName(name);

    if (existingPermission)
      throw new ConflictException("Permissão já cadastrada");

    const permission = await this.permissionDomain.createPermission(
      new PermissionModel({ name, description }),
    );

    return mapPermissionToDto(permission);
  }
}
