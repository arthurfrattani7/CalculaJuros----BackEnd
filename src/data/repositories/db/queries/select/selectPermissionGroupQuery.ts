import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectPermissionGroupQuery = {
  id: true,
  name: true,
  description: true,
  isDefault: true,
  createdAt: true,
  updatedAt: true,
  permissions: {
    select: {
      name: true,
    },
  },
} satisfies Prisma.PermissionGroupSelect;

export type SelectPermissionGroup = Prisma.PermissionGroupGetPayload<{
  select: typeof SelectPermissionGroupQuery;
}>;
