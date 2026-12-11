import { PermissionModel } from "data/entity/permissionModel";
import { PermissionDto } from "presentation/response/models/permission/permission.dto";

export function mapPermissionToDto(entity: PermissionModel): PermissionDto {
  return {
    id: entity.id,
    name: entity.name,
    description: entity.description,
  };
}
