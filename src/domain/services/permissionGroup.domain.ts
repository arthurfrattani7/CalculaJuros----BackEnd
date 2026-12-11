import { Injectable } from "@nestjs/common";
import { PermissionGroupModel } from "data/entity/permissionGroupModel";
import { PermissionGroupRepository } from "data/repositories/db/permissionGroupRepository";
import { PermissionRepository } from "data/repositories/db/permissionRepository";

@Injectable()
export class PermissionGroupDomain {
  constructor(
    private readonly permissionGroupRepository: PermissionGroupRepository,
    private readonly permissionRepository: PermissionRepository,
  ) {}

  async getGroupById(id: string): Promise<PermissionGroupModel | null> {
    return await this.permissionGroupRepository.getGroupById(id);
  }

  async getGroupByName(name: string): Promise<PermissionGroupModel | null> {
    return await this.permissionGroupRepository.getGroupByName(name);
  }

  async getExistingPermissionNames(names: string[]): Promise<string[]> {
    return await this.permissionRepository.getExistingNames(names);
  }

  async createGroup(
    group: PermissionGroupModel,
  ): Promise<PermissionGroupModel> {
    return await this.permissionGroupRepository.createGroup(group);
  }

  async addPermissions(
    id: string,
    permissions: string[],
  ): Promise<PermissionGroupModel> {
    return await this.permissionGroupRepository.addPermissions(id, permissions);
  }
}
