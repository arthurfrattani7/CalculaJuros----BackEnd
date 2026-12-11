import { Injectable } from "@nestjs/common";
import { UserModel } from "data/entity/userModel";
import { PermissionGroupRepository } from "data/repositories/db/permissionGroupRepository";
import { UserRepository } from "data/repositories/db/userRepository";

@Injectable()
export class UserDomain {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly permissionGroupRepository: PermissionGroupRepository,
  ) {}

  async getUserByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.getUserByEmail(email);
  }

  async getDefaultGroupId(): Promise<string | null> {
    return await this.permissionGroupRepository.getDefaultGroupId();
  }

  async createUser(user: UserModel): Promise<UserModel> {
    return await this.userRepository.createUser(user);
  }
}
