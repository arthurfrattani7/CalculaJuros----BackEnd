import { Injectable } from "@nestjs/common";
import { UserModel } from "data/entity/userModel";
import { UserRepository } from "data/repositories/db/userRepository";

@Injectable()
export class UserDomain {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.getUserByEmail(email);
  }

  async createUser(user: UserModel): Promise<UserModel> {
    return await this.userRepository.createUser(user);
  }
}
