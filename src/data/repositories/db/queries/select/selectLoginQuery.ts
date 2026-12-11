import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectLoginQuery = {
  id: true,
  name: true,
  email: true,
  password: true,
  groupId: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
  group: {
    select: {
      name: true,
      permissions: {
        select: {
          name: true,
        },
      },
    },
  },
} satisfies Prisma.UserSelect;

export type SelectLogin = Prisma.UserGetPayload<{
  select: typeof SelectLoginQuery;
}>;
