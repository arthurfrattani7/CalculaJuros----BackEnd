import { z } from "zod";
import { AuditAction } from "../../domain/enums/AuditAction";
import { LogLevel } from "../../domain/enums/LogLevel";
import { BaseModel } from "./baseModel";

const shape = {
  level: z.nativeEnum(LogLevel).nullish(),
  source: z.string().nullish(),
  action: z.nativeEnum(AuditAction),
  message: z.string().nullish(),
  entity: z.string().nullish(),
  entityId: z.string().nullish(),
  oldData: z.unknown().optional(),
  newData: z.unknown().optional(),
  metadata: z.unknown().optional(),
  ipAddress: z.string().nullish(),
  userAgent: z.string().nullish(),
  userId: z.string().uuid().nullish(),
  createdAt: z.date().optional(),
};

export class AuditLogModel extends BaseModel {
  public readonly level?: LogLevel | null;
  public readonly source?: string | null;
  public readonly action: AuditAction;
  public readonly message?: string | null;
  public readonly entity?: string | null;
  public readonly entityId?: string | null;
  public readonly oldData?: unknown;
  public readonly newData?: unknown;
  public readonly metadata?: unknown;
  public readonly ipAddress?: string | null;
  public readonly userAgent?: string | null;
  public readonly userId?: string | null;
  public readonly createdAt?: Date;

  constructor(props: Omit<AuditLogModel, "id">, id?: string) {
    super(props, shape, id);
  }
}
