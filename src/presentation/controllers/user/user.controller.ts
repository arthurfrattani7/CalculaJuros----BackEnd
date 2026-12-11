import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
} from "@nestjs/swagger";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { UserApplication } from "application/applications/user.application";
import { BaseController } from "presentation/controllers/base.controller";
import { RegisterUserRequestBodyDTO } from "presentation/request/user/userRequest.dto";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";
import { z } from "zod";

@Controller("user")
@ApiTags("User")
@UseGuards(ThrottlerGuard)
@Throttle({ default: { limit: 5, ttl: 5 * 60 * 1000 } })
export class UserController extends BaseController {
  constructor(private readonly userApplication: UserApplication) {
    super();
  }

  @Post("register")
  @ApiOperation({
    summary: "Cadastrar um usuário",
    description:
      "Endpoint público. O usuário nasce ativo e no grupo Usuário, e a senha é gravada com hash. Limitado a 5 cadastros a cada 5 minutos por IP.",
  })
  @ApiCreatedResponse({ type: RegisteredUserDto })
  @ApiConflictResponse({ description: "E-mail já cadastrado." })
  @ApiBadRequestResponse({ description: "Nome, e-mail ou senha inválidos." })
  @ApiTooManyRequestsResponse({
    description: "Mais de 5 cadastros em 5 minutos pelo mesmo IP.",
  })
  async register(
    @Body() body: RegisterUserRequestBodyDTO,
  ): Promise<RegisteredUserDto> {
    const { name, email, password } = this.isValid(
      { ...body },
      this.registerSchema,
    );

    return await this.userApplication.register(name, email, password);
  }

  private registerSchema = z.object({
    name: z.string().trim().min(1, { message: "Informe o nome" }).max(191),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email({ message: "Informe um e-mail válido" })
      .max(191),
    password: z
      .string()
      .min(8, { message: "A senha deve ter no mínimo 8 caracteres" })
      .max(72, { message: "A senha deve ter no máximo 72 caracteres" }),
  });
}
