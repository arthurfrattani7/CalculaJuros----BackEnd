import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PermissionGroupModel } from "data/entity/permissionGroupModel";
import { PermissionGroupDomain } from "domain/services/permissionGroup.domain";
import { PermissionGroupDto } from "presentation/response/models/permissionGroup/permissionGroup.dto";
import { mapPermissionGroupToDto } from "../mapping/permissionGroup.mapping";

@Injectable()
export class PermissionGroupApplication {
  constructor(private readonly permissionGroupDomain: PermissionGroupDomain) {}

  async create(
    name: string,
    description: string | null | undefined,
    permissions: string[],
  ): Promise<PermissionGroupDto> {
    const existingGroup = await this.permissionGroupDomain.getGroupByName(name);

    if (existingGroup) throw new ConflictException("Grupo já cadastrado");

    const uniquePermissions = await this.getValidPermissions(permissions);

    const group = await this.permissionGroupDomain.createGroup(
      new PermissionGroupModel({
        name,
        description,
        isDefault: false,
        permissions: uniquePermissions,
      }),
    );

    return mapPermissionGroupToDto(group);
  }

  async addPermissions(
    groupId: string,
    permissions: string[],
  ): Promise<PermissionGroupDto> {
    const existingGroup =
      await this.permissionGroupDomain.getGroupById(groupId);

    if (!existingGroup) throw new NotFoundException("Grupo não encontrado");

    const uniquePermissions = await this.getValidPermissions(permissions);

    const group = await this.permissionGroupDomain.addPermissions(
      groupId,
      uniquePermissions,
    );

    return mapPermissionGroupToDto(group);
  }

  private async getValidPermissions(permissions: string[]): Promise<string[]> {
    const uniquePermissions = [...new Set(permissions)];
    const existingPermissions =
      await this.permissionGroupDomain.getExistingPermissionNames(
        uniquePermissions,
      );
    const unknownPermissions = uniquePermissions.filter(
      (permission) => !existingPermissions.includes(permission),
    );

    if (unknownPermissions.length)
      throw new BadRequestException(
        `Permissão(ões) inexistente(s): ${unknownPermissions.join(", ")}`,
      );

    return uniquePermissions;
  }
}
