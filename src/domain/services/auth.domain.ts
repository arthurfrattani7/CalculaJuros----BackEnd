import { Injectable } from "@nestjs/common";
import { compare, hash } from "bcryptjs";
import { UserModel } from "data/entity/userModel";
import { UserRepository } from "data/repositories/db/userRepository";

const PASSWORD_HASH_ROUNDS = 10;

@Injectable()
export class AuthDomain {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.getUserByEmail(email);
  }

  async isPasswordCorrect(
    password: string,
    user: UserModel | null,
  ): Promise<boolean> {
    if (!user) return false;

    return await compare(password, user.password);
  }

  async hashPassword(password: string): Promise<string> {
    return await hash(password, PASSWORD_HASH_ROUNDS);
  }
}
