import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ThrottlerGuard } from "@nestjs/throttler";
import { CustomerApplication } from "application/applications/customer.application";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { Auth } from "presentation/decorators/auth.decorator";
import { User } from "presentation/decorators/user.decorator";
import { BaseController } from "presentation/controllers/base.controller";
import {
  CreateCustomerRequestBodyDTO,
  EditCustomerRequestBodyDTO,
} from "presentation/request/customer/customerRequest.dto";
import { CustomerListItemDto } from "presentation/response/models/customer/customerListItem.dto";
import { z } from "zod";

@Controller("customer")
@ApiTags("Customer")
@UseGuards(ThrottlerGuard)
export class CustomerController extends BaseController {
  constructor(private readonly customerApplication: CustomerApplication) {
    super();
  }

  @Get()
  @Auth()
  @ApiOperation({
    summary: "Listar os clientes",
    description:
      "Qualquer usuário logado. O Admin vê todos os clientes, e o usuário comum vê somente os próprios.",
  })
  @ApiOkResponse({ type: [CustomerListItemDto] })
  async getCustomerList(
    @User() user: UserSimplify,
  ): Promise<CustomerListItemDto[]> {
    return await this.customerApplication.getCustomerList(user);
  }

  @Get(":id")
  @Auth()
  @ApiOperation({
    summary: "Ver um cliente",
    description:
      "O Admin vê qualquer cliente. O usuário comum vê somente os próprios.",
  })
  @ApiOkResponse({ type: CustomerListItemDto })
  @ApiNotFoundResponse({
    description:
      "Cliente não encontrado, ou pertence a outro usuário (usuário comum).",
  })
  @ApiBadRequestResponse({ description: "Id inválido." })
  async getCustomerById(
    @User() user: UserSimplify,
    @Param("id") id: string,
  ): Promise<CustomerListItemDto> {
    const { id: customerId } = this.isValid({ id }, this.idSchema);

    return await this.customerApplication.getCustomerById(user, customerId);
  }

  @Post()
  @Auth()
  @ApiOperation({
    summary: "Cadastrar um cliente",
    description:
      "Qualquer usuário logado. O cliente fica vinculado ao usuário que o cadastrou, nasce ativo e o e-mail precisa ser único.",
  })
  @ApiCreatedResponse({ type: CustomerListItemDto })
  @ApiConflictResponse({ description: "E-mail já cadastrado." })
  @ApiBadRequestResponse({
    description: "Nome, e-mail ou telefone inválidos.",
  })
  async createCustomer(
    @User() user: UserSimplify,
    @Body() body: CreateCustomerRequestBodyDTO,
  ): Promise<CustomerListItemDto> {
    const { name, email, phone } = this.isValid(
      { ...body },
      this.customerSchema,
    );

    return await this.customerApplication.createCustomer(
      user,
      name,
      email,
      phone,
    );
  }

  @Put(":id")
  @Auth()
  @ApiOperation({
    summary: "Editar nome, e-mail e telefone de um cliente",
    description:
      "O Admin edita qualquer cliente. O usuário comum edita somente os próprios. Não altera o dono nem o status.",
  })
  @ApiOkResponse({ type: CustomerListItemDto })
  @ApiNotFoundResponse({
    description:
      "Cliente não encontrado, ou pertence a outro usuário (usuário comum).",
  })
  @ApiConflictResponse({ description: "E-mail já cadastrado." })
  @ApiBadRequestResponse({
    description: "Id, nome, e-mail ou telefone inválidos.",
  })
  async editCustomer(
    @User() user: UserSimplify,
    @Param("id") id: string,
    @Body() body: EditCustomerRequestBodyDTO,
  ): Promise<CustomerListItemDto> {
    const { id: customerId } = this.isValid({ id }, this.idSchema);
    const { name, email, phone } = this.isValid(
      { ...body },
      this.customerSchema,
    );

    return await this.customerApplication.editCustomer(
      user,
      customerId,
      name,
      email,
      phone,
    );
  }

  @Patch(":id/inactivate")
  @Auth()
  @ApiOperation({
    summary: "Inativar um cliente",
    description:
      "O Admin inativa qualquer cliente. O usuário comum inativa somente os próprios.",
  })
  @ApiOkResponse({ type: CustomerListItemDto })
  @ApiNotFoundResponse({
    description:
      "Cliente não encontrado, ou pertence a outro usuário (usuário comum).",
  })
  @ApiBadRequestResponse({ description: "Id inválido." })
  async inactivateCustomer(
    @User() user: UserSimplify,
    @Param("id") id: string,
  ): Promise<CustomerListItemDto> {
    const { id: customerId } = this.isValid({ id }, this.idSchema);

    return await this.customerApplication.inactivateCustomer(user, customerId);
  }

  @Patch(":id/activate")
  @Auth()
  @ApiOperation({
    summary: "Reativar um cliente",
    description:
      "O Admin reativa qualquer cliente. O usuário comum reativa somente os próprios.",
  })
  @ApiOkResponse({ type: CustomerListItemDto })
  @ApiNotFoundResponse({
    description:
      "Cliente não encontrado, ou pertence a outro usuário (usuário comum).",
  })
  @ApiBadRequestResponse({ description: "Id inválido." })
  async activateCustomer(
    @User() user: UserSimplify,
    @Param("id") id: string,
  ): Promise<CustomerListItemDto> {
    const { id: customerId } = this.isValid({ id }, this.idSchema);

    return await this.customerApplication.activateCustomer(user, customerId);
  }

  private idSchema = z.object({
    id: z.string().uuid({ message: "Id inválido" }),
  });

  private customerSchema = z.object({
    name: z.string().trim().min(1, { message: "Informe o nome" }).max(191),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email({ message: "Informe um e-mail válido" })
      .max(191),
    phone: z.string().trim().min(1, { message: "Informe o telefone" }).max(30),
  });
}
