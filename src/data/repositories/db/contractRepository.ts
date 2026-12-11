import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { ContractModel } from "data/entity/contractModel";
import { ContractStatus } from "domain/enums/ContractStatus";
import { SelectContractQuery } from "data/repositories/db/queries/select/selectContractQuery";

@Injectable()
export class ContractRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getContractList(): Promise<ContractModel[]> {
    const contracts = await this.prisma.contract.findMany({
      select: SelectContractQuery,
    });
    return contracts.map((contract) => this.mapper.contractToModel(contract));
  }

  async getContractById(id: string): Promise<ContractModel | null> {
    const contract = await this.prisma.contract.findUnique({
      where: { id },
      select: SelectContractQuery,
    });
    return this.mapper.contractToModel(contract);
  }

  async getContractListByCustomerId(
    customerId: string,
  ): Promise<ContractModel[]> {
    const contracts = await this.prisma.contract.findMany({
      where: { customerId },
      select: SelectContractQuery,
    });
    return contracts.map((contract) => this.mapper.contractToModel(contract));
  }

  async getContractListByUserId(userId: string): Promise<ContractModel[]> {
    const contracts = await this.prisma.contract.findMany({
      where: { userId },
      select: SelectContractQuery,
    });
    return contracts.map((contract) => this.mapper.contractToModel(contract));
  }

  async createContract(contract: ContractModel): Promise<ContractModel> {
    const createdContract = await this.prisma.contract.create({
      data: {
        userId: contract.userId,
        customerId: contract.customerId,
        principalAmount: contract.principalAmount,
        interestRate: contract.interestRate,
        ratePeriod: contract.ratePeriod,
        interestType: contract.interestType,
        termMonths: contract.termMonths,
        interestAmount: contract.interestAmount,
        totalAmount: contract.totalAmount,
        startDate: contract.startDate,
        status: contract.status,
        notes: contract.notes,
      },
      select: SelectContractQuery,
    });
    return this.mapper.contractToModel(createdContract);
  }

  async editContract(contract: ContractModel): Promise<ContractModel | null> {
    const updatedContract = await this.prisma.contract.update({
      where: { id: contract.id },
      data: {
        principalAmount: contract.principalAmount,
        interestRate: contract.interestRate,
        ratePeriod: contract.ratePeriod,
        interestType: contract.interestType,
        termMonths: contract.termMonths,
        interestAmount: contract.interestAmount,
        totalAmount: contract.totalAmount,
        startDate: contract.startDate,
        notes: contract.notes,
      },
      select: SelectContractQuery,
    });
    return this.mapper.contractToModel(updatedContract);
  }

  async changeContractStatus(
    id: string,
    status: ContractStatus,
  ): Promise<ContractModel> {
    const updatedContract = await this.prisma.contract.update({
      where: { id },
      data: {
        status,
      },
      select: SelectContractQuery,
    });
    return this.mapper.contractToModel(updatedContract);
  }
}
