import { Body, Controller, HttpCode, Post, UseGuards } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { AuthApplication } from "application/applications/auth.application";
import { BaseController } from "presentation/controllers/base.controller";
import { AuthThrottlerGuard } from "presentation/guards/authThrottler.guard";
import { LoginRequestBodyDTO } from "presentation/request/auth/authRequest.dto";
import { LoginResponseDto } from "presentation/response/models/auth/login.dto";
import { z } from "zod";

@Controller("auth")
@ApiTags("Auth")
@UseGuards(AuthThrottlerGuard)
@Throttle({ default: { limit: 5, ttl: 5 * 60 * 1000 } })
export class AuthController extends BaseController {
  constructor(private readonly authApplication: AuthApplication) {
    super();
  }

  @Post("login")
  @HttpCode(200)
  @ApiOperation({
    summary: "Entrar com e-mail e senha",
    description:
      "Devolve o token de sessão de um usuário ativo. Limitado a 5 tentativas a cada 5 minutos por e-mail.",
  })
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiBadRequestResponse({
    description: "E-mail ou senha ausentes ou inválidos.",
  })
  @ApiUnauthorizedResponse({
    description: "E-mail e/ou senha incorreto(s), ou usuário desativado.",
  })
  @ApiTooManyRequestsResponse({
    description: "Mais de 5 tentativas em 5 minutos para o mesmo e-mail.",
  })
  async login(@Body() body: LoginRequestBodyDTO): Promise<LoginResponseDto> {
    const { email, password } = this.isValid({ ...body }, this.loginSchema);

    return await this.authApplication.login(email, password);
  }

  private loginSchema = z.object({
    email: z.string().email({ message: "Informe um e-mail válido" }),
    password: z.string().min(1, { message: "Informe a senha" }).max(72),
  });
}
