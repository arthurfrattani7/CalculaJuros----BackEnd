import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectPermissionQuery = {
  id: true,
  name: true,
  description: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.PermissionSelect;

export type SelectPermission = Prisma.PermissionGetPayload<{
  select: typeof SelectPermissionQuery;
}>;
