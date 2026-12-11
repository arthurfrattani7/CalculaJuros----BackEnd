import { Injectable } from "@nestjs/common";
import { compare, hash } from "bcryptjs";
import { LoginCredentials } from "data/entity/loginCredentialsModel";
import { AuthRepository } from "data/repositories/db/authRepository";

const PASSWORD_HASH_ROUNDS = 10;

@Injectable()
export class AuthDomain {
  constructor(private readonly authRepository: AuthRepository) {}

  async getCredentialsByEmail(email: string): Promise<LoginCredentials | null> {
    return await this.authRepository.getCredentialsByEmail(email);
  }

  async isPasswordCorrect(
    password: string,
    credentials: LoginCredentials | null,
  ): Promise<boolean> {
    if (!credentials) return false;

    return await compare(password, credentials.user.password);
  }

  async getPermissionsByUserId(userId: string): Promise<string[]> {
    return await this.authRepository.getPermissionsByUserId(userId);
  }

  async hashPassword(password: string): Promise<string> {
    return await hash(password, PASSWORD_HASH_ROUNDS);
  }
}
