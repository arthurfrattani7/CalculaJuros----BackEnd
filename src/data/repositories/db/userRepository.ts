import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { UserModel } from "data/entity/userModel";
import { UserRole } from "domain/enums/UserRole";
import { SelectUserQuery } from "data/repositories/db/queries/select/selectUserQuery";

@Injectable()
export class UserRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getUserList(): Promise<UserModel[]> {
    const users = await this.prisma.user.findMany({
      select: SelectUserQuery,
      orderBy: { name: "asc" },
    });
    return users.map((user) => this.mapper.userToModel(user));
  }

  async getUserById(id: string): Promise<UserModel | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(user);
  }

  async getUserByEmail(email: string): Promise<UserModel | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(user);
  }

  async createUser(user: UserModel): Promise<UserModel> {
    const createdUser = await this.prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role,
        isActive: user.isActive,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(createdUser);
  }

  async updateUser(user: UserModel): Promise<UserModel | null> {
    const updatedUser = await this.prisma.user.update({
      where: { id: user.id },
      data: {
        name: user.name,
        email: user.email,
        isActive: user.isActive,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(updatedUser);
  }

  async inativateUser(id: string): Promise<UserModel | null> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        isActive: false,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(updatedUser);
  }

  async activateUser(id: string): Promise<UserModel> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        isActive: true,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(updatedUser);
  }

  async changeUserRole(id: string, role: UserRole): Promise<UserModel> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        role,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(updatedUser);
  }

  async changePassword(id: string, passwordHash: string): Promise<UserModel> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        password: passwordHash,
      },
      select: SelectUserQuery,
    });
    return this.mapper.userToModel(updatedUser);
  }
}
