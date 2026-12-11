import { Global, Module } from "@nestjs/common";
import { PrismaService } from "data/providers/db/prismaService";
import { MapperRepositoryModule } from "data/mapper/mapper.module";
import { UserRepository } from "../db/userRepository";
import { CustomerRepository } from "../db/customerRepository";
import { ContractRepository } from "../db/contractRepository";
import { AuditLogRepository } from "../db/auditLogRepository";
import { AuthRepository } from "../db/authRepository";
import { PermissionGroupRepository } from "../db/permissionGroupRepository";
import { PermissionRepository } from "../db/permissionRepository";

@Global()
@Module({
  imports: [MapperRepositoryModule],

  providers: [
    PrismaService,
    UserRepository,
    CustomerRepository,
    ContractRepository,
    AuditLogRepository,
    AuthRepository,
    PermissionGroupRepository,
    PermissionRepository,
  ],
  exports: [
    PrismaService,
    UserRepository,
    CustomerRepository,
    ContractRepository,
    AuditLogRepository,
    AuthRepository,
    PermissionGroupRepository,
    PermissionRepository,
  ],
})
export class DBModule {}
