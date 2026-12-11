import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectAuditLogQuery = {
  id: true,
  level: true,
  source: true,
  action: true,
  message: true,
  entity: true,
  entityId: true,
  oldData: true,
  newData: true,
  metadata: true,
  ipAddress: true,
  userAgent: true,
  createdAt: true,
  userId: true,
} satisfies Prisma.AuditLogSelect;

export type SelectAuditLog = Prisma.AuditLogGetPayload<{
  select: typeof SelectAuditLogQuery;
}>;
