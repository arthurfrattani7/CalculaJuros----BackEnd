import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { CustomerModel } from "data/entity/customerModel";
import { SelectCustomerQuery } from "data/repositories/db/queries/select/selectCustomerQuery";

@Injectable()
export class CustomerRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getCustomerList(): Promise<CustomerModel[]> {
    const customers = await this.prisma.customer.findMany({
      select: SelectCustomerQuery,
    });
    return customers.map((customer) => this.mapper.customerToModel(customer));
  }

  async getCustomerById(id: string): Promise<CustomerModel | null> {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
      select: SelectCustomerQuery,
    });
    return this.mapper.customerToModel(customer);
  }

  async createCustomer(customer: CustomerModel): Promise<CustomerModel> {
    const createdCustomer = await this.prisma.customer.create({
      data: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        isActive: customer.isActive,
        userId: customer.userId,
      },
      select: SelectCustomerQuery,
    });
    return this.mapper.customerToModel(createdCustomer);
  }

  async editCustomer(customer: CustomerModel): Promise<CustomerModel | null> {
    const updatedCustomer = await this.prisma.customer.update({
      where: { id: customer.id },
      data: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      },
      select: SelectCustomerQuery,
    });
    return this.mapper.customerToModel(updatedCustomer);
  }

  async inactivateCustomer(id: string): Promise<CustomerModel | null> {
    const updatedCustomer = await this.prisma.customer.update({
      where: { id },
      data: {
        isActive: false,
      },
      select: SelectCustomerQuery,
    });
    return this.mapper.customerToModel(updatedCustomer);
  }

  async activateCustomer(id: string): Promise<CustomerModel> {
    const updatedCustomer = await this.prisma.customer.update({
      where: { id },
      data: {
        isActive: true,
      },
      select: SelectCustomerQuery,
    });
    return this.mapper.customerToModel(updatedCustomer);
  }
}
