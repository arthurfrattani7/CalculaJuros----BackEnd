import { Injectable } from "@nestjs/common";
import { UserModel } from "data/entity/userModel";
import { UserRole } from "domain/enums/UserRole";
import { UserRepository } from "data/repositories/db/userRepository";

@Injectable()
export class UserDomain {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserList(): Promise<UserModel[]> {
    return await this.userRepository.getUserList();
  }

  async getUserById(id: string): Promise<UserModel | null> {
    return await this.userRepository.getUserById(id);
  }

  async getUserByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.getUserByEmail(email);
  }

  async createUser(user: UserModel): Promise<UserModel> {
    return await this.userRepository.createUser(user);
  }

  async updateUser(user: UserModel): Promise<UserModel> {
    return await this.userRepository.updateUser(user);
  }

  async inactivateUser(id: string): Promise<UserModel> {
    return await this.userRepository.inativateUser(id);
  }

  async activateUser(id: string): Promise<UserModel> {
    return await this.userRepository.activateUser(id);
  }

  async changeUserRole(id: string, role: UserRole): Promise<UserModel> {
    return await this.userRepository.changeUserRole(id, role);
  }

  async changePassword(id: string, passwordHash: string): Promise<UserModel> {
    return await this.userRepository.changePassword(id, passwordHash);
  }
}
