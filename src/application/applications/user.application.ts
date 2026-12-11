import { ConflictException, Injectable } from "@nestjs/common";
import { UserModel } from "data/entity/userModel";
import { UserRole } from "domain/enums/UserRole";
import { AuthDomain } from "domain/services/auth.domain";
import { UserDomain } from "domain/services/user.domain";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";
import { mapUserToDto } from "../mapping/user.mapping";

@Injectable()
export class UserApplication {
  constructor(
    private readonly userDomain: UserDomain,
    private readonly authDomain: AuthDomain,
  ) {}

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
}
