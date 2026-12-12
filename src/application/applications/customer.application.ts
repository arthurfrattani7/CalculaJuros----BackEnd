import { Injectable, NotFoundException } from "@nestjs/common";
import { CustomerModel } from "data/entity/customerModel";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { UserRole } from "domain/enums/UserRole";
import { AuthDomain } from "domain/services/auth.domain";
import { CustomerDomain } from "domain/services/customer.domain";
import { CustomerListItemDto } from "presentation/response/models/customer/customerListItem.dto";
import { mapCustomerToListItemDto } from "../mapping/customer.mapping";

@Injectable()
export class CustomerApplication {
  constructor(
    private readonly customerDomain: CustomerDomain,
    private readonly authDomain: AuthDomain,
  ) {}

  async getCustomerList(
    loggedUser: UserSimplify,
  ): Promise<CustomerListItemDto[]> {
    const customers = await this.customerDomain.getCustomerList();

    const visibleCustomers =
      loggedUser.role === UserRole.ADMIN
        ? customers
        : customers.filter((customer) => customer.userId === loggedUser.id);

    return visibleCustomers.map((customer) =>
      mapCustomerToListItemDto(customer),
    );
  }

  async getCustomerById(
    loggedUser: UserSimplify,
    id: string,
  ): Promise<CustomerListItemDto> {
    const customer = await this.findCustomer(loggedUser, id);

    return mapCustomerToListItemDto(customer);
  }

  async createCustomer(
    loggedUser: UserSimplify,
    name: string,
    email: string | null,
    phone: string,
  ): Promise<CustomerListItemDto> {
    const customer = await this.customerDomain.createCustomer(
      new CustomerModel({
        name,
        email,
        phone,
        isActive: true,
        userId: loggedUser.id,
      }),
    );

    return mapCustomerToListItemDto(customer);
  }

  async editCustomer(
    loggedUser: UserSimplify,
    id: string,
    name: string,
    email: string | null,
    phone: string,
  ): Promise<CustomerListItemDto> {
    const customer = await this.findCustomer(loggedUser, id);

    const updatedCustomer = await this.customerDomain.editCustomer(
      new CustomerModel(
        {
          name,
          email,
          phone,
          isActive: customer.isActive,
          userId: customer.userId,
        },
        customer.id,
      ),
    );

    return mapCustomerToListItemDto(updatedCustomer);
  }

  async inactivateCustomer(
    loggedUser: UserSimplify,
    id: string,
  ): Promise<CustomerListItemDto> {
    const customer = await this.findCustomer(loggedUser, id);

    if (!customer) {
      throw new NotFoundException("Cliente não encontrado");
    }

    if (!customer.isActive) {
      throw new NotFoundException("Cliente já está inativo");
    }

    const updatedCustomer = await this.customerDomain.inactivateCustomer(id);

    return mapCustomerToListItemDto(updatedCustomer);
  }

  async activateCustomer(
    loggedUser: UserSimplify,
    id: string,
  ): Promise<CustomerListItemDto> {
    const customer = await this.findCustomer(loggedUser, id);

    if (!customer) {
      throw new NotFoundException("Cliente não encontrado");
    }

    if (customer.isActive) {
      throw new NotFoundException("Cliente já está ativo");
    }

    const updatedCustomer = await this.customerDomain.activateCustomer(id);

    return mapCustomerToListItemDto(updatedCustomer);
  }

  private async findCustomer(
    loggedUser: UserSimplify,
    id: string,
  ): Promise<CustomerModel> {
    const customer = await this.customerDomain.getCustomerById(id);

    if (
      !customer ||
      (loggedUser.role !== UserRole.ADMIN && customer.userId !== loggedUser.id)
    )
      throw new NotFoundException("Cliente não encontrado");

    return customer;
  }
}
