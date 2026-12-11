import { Prisma } from "../../../../../../generated/prisma/client";

export const SelectContractQuery = {
  id: true,
  userId: true,
  customerId: true,
  principalAmount: true,
  interestRate: true,
  ratePeriod: true,
  interestType: true,
  termMonths: true,
  interestAmount: true,
  totalAmount: true,
  startDate: true,
  status: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ContractSelect;

export type SelectContract = Prisma.ContractGetPayload<{
  select: typeof SelectContractQuery;
}>;
