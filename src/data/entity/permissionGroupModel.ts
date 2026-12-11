import { z } from 'zod';
import { BaseModel } from './baseModel';

const shape = {
  name: z.string().min(1),
  description: z.string().nullish(),
  isDefault: z.boolean().default(false),
  permissions: z.array(z.string()),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class PermissionGroupModel extends BaseModel {
  public readonly name: string;
  public readonly description?: string | null;
  public readonly isDefault: boolean;
  public readonly permissions: string[];
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<PermissionGroupModel, 'id'>, id?: string) {
    super(props, shape, id);
  }
}
