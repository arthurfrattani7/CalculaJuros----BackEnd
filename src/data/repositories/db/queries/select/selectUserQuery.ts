import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectUserQuery = {
  id: true,
  name: true,
  email: true,
  password: true,
  groupId: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

export type SelectUser = Prisma.UserGetPayload<{
  select: typeof SelectUserQuery;
}>;
