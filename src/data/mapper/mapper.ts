import { Injectable } from "@nestjs/common";
import { AuditLogModel } from "data/entity/auditLogModel";
import { ContractModel } from "data/entity/contractModel";
import { CustomerModel } from "data/entity/customerModel";
import { UserModel } from "data/entity/userModel";
import { LoginCredentials } from "data/entity/loginCredentialsModel";
import { PermissionGroupModel } from "data/entity/permissionGroupModel";
import { PermissionModel } from "data/entity/permissionModel";
import { SelectAuditLog } from "data/repositories/db/queries/select/selectAuditLogQuery";
import { SelectContract } from "data/repositories/db/queries/select/selectContractQuery";
import { SelectCustomer } from "data/repositories/db/queries/select/selectCustomerQuery";
import { SelectUser } from "data/repositories/db/queries/select/selectUserQuery";
import { SelectLogin } from "data/repositories/db/queries/select/selectLoginQuery";
import { SelectPermissionGroup } from "data/repositories/db/queries/select/selectPermissionGroupQuery";
import { SelectPermission } from "data/repositories/db/queries/select/selectPermissionQuery";

@Injectable()
export class MapperRepository {

    auditLogToModel(auditLog: SelectAuditLog): AuditLogModel;
    auditLogToModel(auditLog: SelectAuditLog | null): AuditLogModel | null;
    auditLogToModel(auditLog: SelectAuditLog | null): AuditLogModel | null {
        if (!auditLog) return null;
        return new AuditLogModel({
            level: auditLog.level,
            source: auditLog.source,
            action: auditLog.action,
            message: auditLog.message,
            entity: auditLog.entity,
            entityId: auditLog.entityId,
            oldData: auditLog.oldData,
            newData: auditLog.newData,
            metadata: auditLog.metadata,
            ipAddress: auditLog.ipAddress,
            userAgent: auditLog.userAgent,
            userId: auditLog.userId,
            createdAt: auditLog.createdAt,
        }, auditLog.id);
    }

    contractToModel(contract: SelectContract): ContractModel;
    contractToModel(contract: SelectContract | null): ContractModel | null;
    contractToModel(contract: SelectContract | null): ContractModel | null {
        if (!contract) return null;
        return new ContractModel({
            userId: contract.userId,
            customerId: contract.customerId,
            principalAmount: contract.principalAmount,
            interestRate: contract.interestRate,
            ratePeriod: contract.ratePeriod,
            interestType: contract.interestType,
            termMonths: contract.termMonths,
            interestAmount: contract.interestAmount,
            totalAmount: contract.totalAmount,
            startDate: contract.startDate,
            status: contract.status,
            notes: contract.notes,
            createdAt: contract.createdAt,
            updatedAt: contract.updatedAt,
        }, contract.id);
    }

    customerToModel(customer: SelectCustomer): CustomerModel;
    customerToModel(customer: SelectCustomer | null): CustomerModel | null;
    customerToModel(customer: SelectCustomer | null): CustomerModel | null {
        if (!customer) return null;
        return new CustomerModel({
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            isActive: customer.isActive,
            userId: customer.userId,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        }, customer.id);
    }

    userToModel(user: SelectUser): UserModel;
    userToModel(user: SelectUser | null): UserModel | null;
    userToModel(user: SelectUser | null): UserModel | null {
        if (!user) return null;
        return new UserModel({
            name: user.name,
            email: user.email,
            password: user.password,
            groupId: user.groupId,
            isActive: user.isActive,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }, user.id);
    }

    loginToCredentials(login: SelectLogin): LoginCredentials;
    loginToCredentials(login: SelectLogin | null): LoginCredentials | null;
    loginToCredentials(login: SelectLogin | null): LoginCredentials | null {
        if (!login) return null;
        return {
            user: this.userToModel(login),
            groupName: login.group.name,
            permissions: login.group.permissions.map((permission) => permission.name),
        };
    }

    permissionGroupToModel(group: SelectPermissionGroup): PermissionGroupModel;
    permissionGroupToModel(group: SelectPermissionGroup | null): PermissionGroupModel | null;
    permissionGroupToModel(group: SelectPermissionGroup | null): PermissionGroupModel | null {
        if (!group) return null;
        return new PermissionGroupModel({
            name: group.name,
            description: group.description,
            isDefault: group.isDefault,
            permissions: group.permissions.map((permission) => permission.name),
            createdAt: group.createdAt,
            updatedAt: group.updatedAt,
        }, group.id);
    }

    permissionToModel(permission: SelectPermission): PermissionModel;
    permissionToModel(permission: SelectPermission | null): PermissionModel | null;
    permissionToModel(permission: SelectPermission | null): PermissionModel | null {
        if (!permission) return null;
        return new PermissionModel({
            name: permission.name,
            description: permission.description,
            createdAt: permission.createdAt,
            updatedAt: permission.updatedAt,
        }, permission.id);
    }
}
