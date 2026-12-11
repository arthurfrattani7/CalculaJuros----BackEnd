import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { PermissionGroupModel } from "data/entity/permissionGroupModel";
import { SelectPermissionGroupQuery } from "data/repositories/db/queries/select/selectPermissionGroupQuery";

@Injectable()
export class PermissionGroupRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getDefaultGroupId(): Promise<string | null> {
    const group = await this.prisma.permissionGroup.findFirst({
      where: { isDefault: true },
      select: { id: true },
    });
    return group?.id ?? null;
  }

  async getGroupById(id: string): Promise<PermissionGroupModel | null> {
    const group = await this.prisma.permissionGroup.findUnique({
      where: { id },
      select: SelectPermissionGroupQuery,
    });
    return this.mapper.permissionGroupToModel(group);
  }

  async getGroupByName(name: string): Promise<PermissionGroupModel | null> {
    const group = await this.prisma.permissionGroup.findUnique({
      where: { name },
      select: SelectPermissionGroupQuery,
    });
    return this.mapper.permissionGroupToModel(group);
  }

  async createGroup(
    group: PermissionGroupModel,
  ): Promise<PermissionGroupModel> {
    const createdGroup = await this.prisma.permissionGroup.create({
      data: {
        name: group.name,
        description: group.description,
        isDefault: group.isDefault,
        permissions: {
          connect: group.permissions.map((name) => ({ name })),
        },
      },
      select: SelectPermissionGroupQuery,
    });
    return this.mapper.permissionGroupToModel(createdGroup);
  }

  async addPermissions(
    id: string,
    permissions: string[],
  ): Promise<PermissionGroupModel> {
    const updatedGroup = await this.prisma.permissionGroup.update({
      where: { id },
      data: {
        permissions: {
          connect: permissions.map((name) => ({ name })),
        },
      },
      select: SelectPermissionGroupQuery,
    });
    return this.mapper.permissionGroupToModel(updatedGroup);
  }
}
