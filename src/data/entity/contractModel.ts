import { z } from "zod";
import { ContractStatus } from "../../domain/enums/ContractStatus";
import { InterestType } from "../../domain/enums/InterestType";
import { RatePeriod } from "../../domain/enums/RatePeriod";
import { BaseModel } from "./baseModel";

const shape = {
  userId: z.string().uuid(),
  customerId: z.string().uuid(),
  principalAmount: z.number().positive(),
  interestRate: z.number().nonnegative(),
  ratePeriod: z.nativeEnum(RatePeriod),
  interestType: z.nativeEnum(InterestType),
  termMonths: z.number().int().positive(),
  interestAmount: z.number().nonnegative(),
  totalAmount: z.number().nonnegative(),
  startDate: z.coerce.date(),
  status: z.nativeEnum(ContractStatus).default(ContractStatus.ACTIVE),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
};

export class ContractModel extends BaseModel {
  public readonly userId: string;
  public readonly customerId: string;
  public readonly principalAmount: number;
  public readonly interestRate: number;
  public readonly ratePeriod: RatePeriod;
  public readonly interestType: InterestType;
  public readonly termMonths: number;
  public readonly interestAmount: number;
  public readonly totalAmount: number;
  public readonly startDate: Date;
  public readonly status: ContractStatus;
  public readonly notes?: string | null;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: Omit<ContractModel, "id">, id?: string) {
    super(props, shape, id);
  }
}
