import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { AuditLogModel } from "data/entity/auditLogModel";
import { SelectAuditLogQuery } from "data/repositories/db/queries/select/selectAuditLogQuery";
import { Prisma } from "../../../../generated/prisma/client";

@Injectable()
export class AuditLogRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getAuditLogList(): Promise<AuditLogModel[]> {
    const auditLogs = await this.prisma.auditLog.findMany({
      select: SelectAuditLogQuery,
      orderBy: { createdAt: "desc" },
    });
    return auditLogs.map((auditLog) => this.mapper.auditLogToModel(auditLog));
  }

  async getAuditLogById(id: string): Promise<AuditLogModel | null> {
    const auditLog = await this.prisma.auditLog.findUnique({
      where: { id },
      select: SelectAuditLogQuery,
    });
    return this.mapper.auditLogToModel(auditLog);
  }

  async getAuditLogListByUserId(userId: string): Promise<AuditLogModel[]> {
    const auditLogs = await this.prisma.auditLog.findMany({
      where: { userId },
      select: SelectAuditLogQuery,
      orderBy: { createdAt: "desc" },
    });
    return auditLogs.map((auditLog) => this.mapper.auditLogToModel(auditLog));
  }

  async getAuditLogListByEntity(
    entity: string,
    entityId?: string,
  ): Promise<AuditLogModel[]> {
    const auditLogs = await this.prisma.auditLog.findMany({
      where: { entity, ...(entityId ? { entityId } : {}) },
      select: SelectAuditLogQuery,
      orderBy: { createdAt: "desc" },
    });
    return auditLogs.map((auditLog) => this.mapper.auditLogToModel(auditLog));
  }

  async createAuditLog(auditLog: AuditLogModel): Promise<AuditLogModel> {
    const createdAuditLog = await this.prisma.auditLog.create({
      data: {
        level: auditLog.level,
        source: auditLog.source,
        action: auditLog.action,
        message: auditLog.message,
        entity: auditLog.entity,
        entityId: auditLog.entityId,
        oldData: this.toJson(auditLog.oldData),
        newData: this.toJson(auditLog.newData),
        metadata: this.toJson(auditLog.metadata),
        ipAddress: auditLog.ipAddress,
        userAgent: auditLog.userAgent,
        userId: auditLog.userId,
      },
      select: SelectAuditLogQuery,
    });
    return this.mapper.auditLogToModel(createdAuditLog);
  }

  private toJson(
    value: unknown,
  ): Prisma.InputJsonValue | typeof Prisma.DbNull | undefined {
    if (value === undefined) return undefined;
    if (value === null) return Prisma.DbNull;
    return value as Prisma.InputJsonValue;
  }
}
