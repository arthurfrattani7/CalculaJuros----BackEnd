import { z } from "zod";
import { UserRole } from "domain/enums/UserRole";
import { BaseModel } from "./baseModel";

const shape = {
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(1),
  role: z.nativeEnum(UserRole).default(UserRole.USER),
  isActive: z.boolean().default(true),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class UserModel extends BaseModel {
  public readonly name: string;
  public readonly email: string;
  public readonly password: string;
  public readonly role: UserRole;
  public readonly isActive: boolean;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<UserModel, "id">, id?: string) {
    super(props, shape, id);
  }
}
