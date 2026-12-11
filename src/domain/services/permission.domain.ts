import { Injectable } from "@nestjs/common";
import { PermissionModel } from "data/entity/permissionModel";
import { PermissionRepository } from "data/repositories/db/permissionRepository";

@Injectable()
export class PermissionDomain {
  constructor(private readonly permissionRepository: PermissionRepository) {}

  async getPermissionByName(name: string): Promise<PermissionModel | null> {
    return await this.permissionRepository.getPermissionByName(name);
  }

  async createPermission(
    permission: PermissionModel,
  ): Promise<PermissionModel> {
    return await this.permissionRepository.createPermission(permission);
  }
}
