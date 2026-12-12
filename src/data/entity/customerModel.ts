import { z } from "zod";
import { BaseModel } from "./baseModel";

const shape = {
  name: z.string().min(1),
  email: z.string().email().nullish(),
  phone: z.string().min(1),
  isActive: z.boolean().default(true),
  userId: z.string().uuid(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class CustomerModel extends BaseModel {
  public readonly name: string;
  public readonly email?: string | null;
  public readonly phone: string;
  public readonly isActive: boolean;
  public readonly userId: string;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<CustomerModel, "id">, id?: string) {
    super(props, shape, id);
  }
}
