import { UserModel } from "../../data/entity/userModel";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";

export function mapUserToDto(entity: UserModel): RegisteredUserDto {
  return {
    id: entity.id,
    name: entity.name,
    email: entity.email,
  };
}
