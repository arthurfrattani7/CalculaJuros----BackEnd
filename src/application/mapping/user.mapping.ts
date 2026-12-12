import { UserModel } from "../../data/entity/userModel";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";
import { UserListItemDto } from "presentation/response/models/user/userListItem.dto";

export function mapUserToDto(entity: UserModel): RegisteredUserDto {
  return {
    id: entity.id,
    name: entity.name,
    email: entity.email,
  };
}

export function mapUserToListItemDto(entity: UserModel): UserListItemDto {
  return {
    id: entity.id,
    name: entity.name,
    email: entity.email,
    role: entity.role,
    isActive: entity.isActive,
    createdAt: entity.createdAt,
  };
}
