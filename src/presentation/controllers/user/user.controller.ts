import {
  Body,
  Controller,
  Get,
  HttpCode,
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
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
} from "@nestjs/swagger";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { UserApplication } from "application/applications/user.application";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { UserRole } from "domain/enums/UserRole";
import { Auth } from "presentation/decorators/auth.decorator";
import { User } from "presentation/decorators/user.decorator";
import { BaseController } from "presentation/controllers/base.controller";
import {
  ChangePasswordRequestBodyDTO,
  ChangeUserRoleRequestBodyDTO,
  EditUserRequestBodyDTO,
  RegisterUserRequestBodyDTO,
} from "presentation/request/user/userRequest.dto";
import { RegisteredUserDto } from "presentation/response/models/user/registeredUser.dto";
import { UserListItemDto } from "presentation/response/models/user/userListItem.dto";
import { z } from "zod";

@Controller("user")
@ApiTags("User")
@UseGuards(ThrottlerGuard)
export class UserController extends BaseController {
  constructor(private readonly userApplication: UserApplication) {
    super();
  }

  @Get()
  @Auth(UserRole.ADMIN)
  @ApiOperation({
    summary: "Listar os usuários",
    description:
      "Somente para Admin. Devolve todos os usuários, ativos e inativos, em ordem alfabética. A senha nunca é devolvida.",
  })
  @ApiOkResponse({ type: [UserListItemDto] })
  async getUserList(): Promise<UserListItemDto[]> {
    return await this.userApplication.getUserList();
  }

  @Get("me")
  @Auth()
  @ApiOperation({
    summary: "Ver a própria conta",
    description: "Qualquer usuário logado.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  async getMe(@User() user: UserSimplify): Promise<UserListItemDto> {
    return await this.userApplication.getUserById(user.id);
  }

  @Patch("password")
  @Auth()
  @HttpCode(204)
  @Throttle({ default: { limit: 5, ttl: 5 * 60 * 1000 } })
  @ApiOperation({
    summary: "Trocar a própria senha",
    description:
      "Qualquer usuário logado. Exige a senha atual. Limitado a 5 tentativas a cada 5 minutos por IP.",
  })
  @ApiNoContentResponse({ description: "Senha alterada." })
  @ApiBadRequestResponse({
    description:
      "Senha atual incorreta, nova senha igual à atual ou fora do tamanho permitido.",
  })
  @ApiTooManyRequestsResponse({
    description: "Mais de 5 tentativas em 5 minutos pelo mesmo IP.",
  })
  async changePassword(
    @User() user: UserSimplify,
    @Body() body: ChangePasswordRequestBodyDTO,
  ): Promise<void> {
    const { currentPassword, newPassword } = this.isValid(
      { ...body },
      this.changePasswordSchema,
    );

    await this.userApplication.changePassword(
      user.id,
      currentPassword,
      newPassword,
    );
  }

  @Get(":id")
  @Auth(UserRole.ADMIN)
  @ApiOperation({
    summary: "Ver um usuário",
    description: "Somente para Admin.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  @ApiNotFoundResponse({ description: "Usuário não encontrado." })
  @ApiBadRequestResponse({ description: "Id inválido." })
  async getUserById(@Param("id") id: string): Promise<UserListItemDto> {
    const { id: userId } = this.isValid({ id }, this.idSchema);

    return await this.userApplication.getUserById(userId);
  }

  @Put(":id")
  @Auth()
  @ApiOperation({
    summary: "Editar nome e e-mail de um usuário",
    description:
      "Admin edita qualquer usuário. Usuário comum edita somente a própria conta. Não altera senha, perfil nem status: para isso existem rotas próprias.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  @ApiForbiddenResponse({
    description: "Usuário comum tentando editar outra conta.",
  })
  @ApiNotFoundResponse({ description: "Usuário não encontrado." })
  @ApiConflictResponse({ description: "E-mail já cadastrado." })
  @ApiBadRequestResponse({ description: "Id, nome ou e-mail inválidos." })
  async editUser(
    @User() user: UserSimplify,
    @Param("id") id: string,
    @Body() body: EditUserRequestBodyDTO,
  ): Promise<UserListItemDto> {
    const { id: userId } = this.isValid({ id }, this.idSchema);
    const { name, email } = this.isValid({ ...body }, this.editSchema);

    return await this.userApplication.editUser(user, userId, name, email);
  }

  @Patch(":id/inactivate")
  @Auth(UserRole.ADMIN)
  @ApiOperation({
    summary: "Inativar um usuário",
    description:
      "Somente para Admin. O usuário inativo não consegue mais usar o sistema. O Admin não pode inativar a própria conta.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  @ApiNotFoundResponse({ description: "Usuário não encontrado." })
  @ApiBadRequestResponse({
    description: "Id inválido ou tentativa de inativar a própria conta.",
  })
  async inactivateUser(
    @User() user: UserSimplify,
    @Param("id") id: string,
  ): Promise<UserListItemDto> {
    const { id: userId } = this.isValid({ id }, this.idSchema);

    return await this.userApplication.inactivateUser(user.id, userId);
  }

  @Patch(":id/activate")
  @Auth(UserRole.ADMIN)
  @ApiOperation({
    summary: "Reativar um usuário",
    description: "Somente para Admin.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  @ApiNotFoundResponse({ description: "Usuário não encontrado." })
  @ApiBadRequestResponse({ description: "Id inválido." })
  async activateUser(@Param("id") id: string): Promise<UserListItemDto> {
    const { id: userId } = this.isValid({ id }, this.idSchema);

    return await this.userApplication.activateUser(userId);
  }

  @Patch(":id/role")
  @Auth(UserRole.ADMIN)
  @ApiOperation({
    summary: "Mudar o perfil de um usuário",
    description:
      "Somente para Admin. 1 = Admin, 2 = Usuário. O Admin não pode alterar o próprio perfil, assim sempre sobra pelo menos um Admin.",
  })
  @ApiOkResponse({ type: UserListItemDto })
  @ApiNotFoundResponse({ description: "Usuário não encontrado." })
  @ApiBadRequestResponse({
    description:
      "Id ou perfil inválido, ou tentativa de alterar o próprio perfil.",
  })
  async changeUserRole(
    @User() user: UserSimplify,
    @Param("id") id: string,
    @Body() body: ChangeUserRoleRequestBodyDTO,
  ): Promise<UserListItemDto> {
    const { id: userId } = this.isValid({ id }, this.idSchema);
    const { role } = this.isValid({ ...body }, this.roleSchema);

    return await this.userApplication.changeUserRole(user.id, userId, role);
  }

  @Post("register")
  @Throttle({ default: { limit: 5, ttl: 5 * 60 * 1000 } })
  @ApiOperation({
    summary: "Cadastrar um usuário",
    description:
      "Endpoint público. O usuário nasce ativo e com o perfil Usuário, e a senha é gravada com hash. Limitado a 5 cadastros a cada 5 minutos por IP.",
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

  private idSchema = z.object({
    id: z.string().uuid({ message: "Id inválido" }),
  });

  private nameSchema = z
    .string()
    .trim()
    .min(1, { message: "Informe o nome" })
    .max(191);

  private emailSchema = z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Informe um e-mail válido" })
    .max(191);

  private passwordSchema = z
    .string()
    .min(8, { message: "A senha deve ter no mínimo 8 caracteres" })
    .max(72, { message: "A senha deve ter no máximo 72 caracteres" });

  private registerSchema = z.object({
    name: this.nameSchema,
    email: this.emailSchema,
    password: this.passwordSchema,
  });

  private editSchema = z.object({
    name: this.nameSchema,
    email: this.emailSchema,
  });

  private roleSchema = z.object({
    role: z.nativeEnum(UserRole, {
      message: "Perfil inválido. Use 1 (Admin) ou 2 (Usuário)",
    }),
  });

  private changePasswordSchema = z.object({
    currentPassword: z
      .string()
      .min(1, { message: "Informe a senha atual" })
      .max(72),
    newPassword: this.passwordSchema,
  });
}
