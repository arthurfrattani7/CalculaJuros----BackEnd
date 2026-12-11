import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectCustomerQuery = {
  id: true,
  name: true,
  email: true,
  phone: true,
  isActive: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.CustomerSelect;

export type SelectCustomer = Prisma.CustomerGetPayload<{
  select: typeof SelectCustomerQuery;
}>;
