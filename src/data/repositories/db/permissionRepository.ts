import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { PermissionModel } from "data/entity/permissionModel";
import { SelectPermissionQuery } from "data/repositories/db/queries/select/selectPermissionQuery";

@Injectable()
export class PermissionRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getExistingNames(names: string[]): Promise<string[]> {
    const permissions = await this.prisma.permission.findMany({
      where: { name: { in: names } },
      select: { name: true },
    });
    return permissions.map((permission) => permission.name);
  }

  async getPermissionByName(name: string): Promise<PermissionModel | null> {
    const permission = await this.prisma.permission.findUnique({
      where: { name },
      select: SelectPermissionQuery,
    });
    return this.mapper.permissionToModel(permission);
  }

  async createPermission(
    permission: PermissionModel,
  ): Promise<PermissionModel> {
    const createdPermission = await this.prisma.permission.create({
      data: {
        name: permission.name,
        description: permission.description,
      },
      select: SelectPermissionQuery,
    });
    return this.mapper.permissionToModel(createdPermission);
  }
}
