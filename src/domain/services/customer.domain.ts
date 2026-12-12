import { Injectable } from "@nestjs/common";
import { CustomerModel } from "data/entity/customerModel";
import { CustomerRepository } from "data/repositories/db/customerRepository";

@Injectable()
export class CustomerDomain {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async getCustomerList(): Promise<CustomerModel[]> {
    return await this.customerRepository.getCustomerList();
  }

  async getCustomerById(id: string): Promise<CustomerModel> {
    return await this.customerRepository.getCustomerById(id);
  }

  async createCustomer(customer: CustomerModel): Promise<CustomerModel> {
    return await this.customerRepository.createCustomer(customer);
  }

  async editCustomer(customer: CustomerModel): Promise<CustomerModel> {
    return await this.customerRepository.editCustomer(customer);
  }

  async inactivateCustomer(id: string): Promise<CustomerModel> {
    return await this.customerRepository.inactivateCustomer(id);
  }

  async activateCustomer(id: string): Promise<CustomerModel> {
    return await this.customerRepository.activateCustomer(id);
  }
}
