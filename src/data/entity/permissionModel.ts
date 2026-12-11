import { z } from 'zod';
import { BaseModel } from './baseModel';

const shape = {
  name: z.string().min(1),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class PermissionModel extends BaseModel {
  public readonly name: string;
  public readonly description?: string | null;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<PermissionModel, 'id'>, id?: string) {
    super(props, shape, id);
  }
}
