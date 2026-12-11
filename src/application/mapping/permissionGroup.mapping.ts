import { PermissionGroupModel } from "data/entity/permissionGroupModel";
import { PermissionGroupDto } from "presentation/response/models/permissionGroup/permissionGroup.dto";

export function mapPermissionGroupToDto(
  entity: PermissionGroupModel,
): PermissionGroupDto {
  return {
    id: entity.id,
    name: entity.name,
    description: entity.description,
    permissions: entity.permissions,
  };
}
