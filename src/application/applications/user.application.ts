import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { UserModel } from "data/entity/userModel";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { UserRole } from "domain/enums/UserRole";
import { AuthDomain } from "domain/services/auth.domain";
import { UserDomain } from "domain/services/user.domain";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";
import { UserListItemDto } from "presentation/response/models/user/userListItem.dto";
import { mapUserToDto, mapUserToListItemDto } from "../mapping/user.mapping";

@Injectable()
export class UserApplication {
  constructor(
    private readonly userDomain: UserDomain,
    private readonly authDomain: AuthDomain,
  ) {}

  async getUserList(): Promise<UserListItemDto[]> {
    const users = await this.userDomain.getUserList();

    return users.map((user) => mapUserToListItemDto(user));
  }

  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<RegisteredUserDto> {
    const existingUser = await this.userDomain.getUserByEmail(email);

    if (existingUser) throw new ConflictException("E-mail já cadastrado");

    const passwordHash = await this.authDomain.hashPassword(password);

    const user = await this.userDomain.createUser(
      new UserModel({
        name,
        email,
        password: passwordHash,
        role: UserRole.USER,
        isActive: true,
      }),
    );

    return mapUserToDto(user);
  }

  async getUserById(id: string): Promise<UserListItemDto> {
    const user = await this.findUser(id);

    return mapUserToListItemDto(user);
  }

  async editUser(
    loggedUser: UserSimplify,
    id: string,
    name: string,
    email: string,
  ): Promise<UserListItemDto> {
    if (loggedUser.role !== UserRole.ADMIN && loggedUser.id !== id)
      throw new ForbiddenException("Você só pode editar a própria conta");

    const user = await this.findUser(id);
    if (email !== user.email) {
      const userWithEmail = await this.userDomain.getUserByEmail(email);

      if (userWithEmail) throw new ConflictException("E-mail já cadastrado");
    }

    const updatedUser = await this.userDomain.updateUser(
      new UserModel(
        {
          name,
          email,
          password: user.password,
          role: user.role,
          isActive: user.isActive,
        },
        user.id,
      ),
    );

    return mapUserToListItemDto(updatedUser);
  }

  async inactivateUser(
    loggedUserId: string,
    id: string,
  ): Promise<UserListItemDto> {
    if (loggedUserId === id)
      throw new BadRequestException("Você não pode inativar a própria conta");

    await this.findUser(id);

    const user = await this.userDomain.inactivateUser(id);

    return mapUserToListItemDto(user);
  }

  async activateUser(id: string): Promise<UserListItemDto> {
    await this.findUser(id);

    const user = await this.userDomain.activateUser(id);

    return mapUserToListItemDto(user);
  }

  async changeUserRole(
    loggedUserId: string,
    id: string,
    role: UserRole,
  ): Promise<UserListItemDto> {
    if (loggedUserId === id)
      throw new BadRequestException("Você não pode alterar o próprio perfil");

    await this.findUser(id);

    const user = await this.userDomain.changeUserRole(id, role);

    return mapUserToListItemDto(user);
  }

  async changePassword(
    id: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    const user = await this.findUser(id);

    const isPasswordCorrect = await this.authDomain.isPasswordCorrect(
      currentPassword,
      user,
    );

    if (!isPasswordCorrect)
      throw new BadRequestException("Senha atual incorreta");
    if (currentPassword === newPassword)
      throw new BadRequestException(
        "A nova senha deve ser diferente da senha atual",
      );

    const passwordHash = await this.authDomain.hashPassword(newPassword);

    await this.userDomain.changePassword(id, passwordHash);
  }

  private async findUser(id: string): Promise<UserModel> {
    const user = await this.userDomain.getUserById(id);

    if (!user) throw new NotFoundException("Usuário não encontrado");

    return user;
  }
}
