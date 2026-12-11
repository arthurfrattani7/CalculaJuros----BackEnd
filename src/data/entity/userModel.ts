import { z } from 'zod';
import { BaseModel } from './baseModel';

const shape = {
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(1),
  groupId: z.string().min(1),
  isActive: z.boolean().default(true),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class UserModel extends BaseModel {
  public readonly name: string;
  public readonly email: string;
  public readonly password: string;
  public readonly groupId: string;
  public readonly isActive: boolean;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<UserModel, 'id'>, id?: string) {
    super(props, shape, id);
  }
}
