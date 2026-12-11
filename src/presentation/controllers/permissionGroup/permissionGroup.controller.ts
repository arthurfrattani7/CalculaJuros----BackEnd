import { Body, Controller, HttpCode, Param, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from "@nestjs/swagger";
import { PermissionGroupApplication } from "application/applications/permissionGroup.application";
import { BaseController } from "presentation/controllers/base.controller";
import { Auth } from "presentation/decorators/auth.decorator";
import {
  AddPermissionsRequestBodyDTO,
  CreatePermissionGroupRequestBodyDTO,
} from "presentation/request/permissionGroup/permissionGroupRequest.dto";
import { PermissionGroupDto } from "presentation/response/models/permissionGroup/permissionGroup.dto";
import { z } from "zod";

@Controller("permission-group")
@ApiTags("Permission Group")
export class PermissionGroupController extends BaseController {
  constructor(
    private readonly permissionGroupApplication: PermissionGroupApplication,
  ) {
    super();
  }

  @Post()
  @Auth("user.manage")
  @ApiOperation({
    summary: "Criar um grupo de permissão",
    description:
      "Exige a permissão user.manage. O grupo nasce sem ser o padrão de cadastro.",
  })
  @ApiCreatedResponse({ type: PermissionGroupDto })
  @ApiConflictResponse({ description: "Grupo já cadastrado." })
  @ApiBadRequestResponse({
    description: "Dados inválidos ou permissão inexistente.",
  })
  async create(
    @Body() body: CreatePermissionGroupRequestBodyDTO,
  ): Promise<PermissionGroupDto> {
    const { name, description, permissions } = this.isValid(
      { ...body },
      this.createSchema,
    );

    return await this.permissionGroupApplication.create(
      name,
      description,
      permissions,
    );
  }

  @Post(":id/permissions")
  @HttpCode(200)
  @Auth("user.manage")
  @ApiOperation({
    summary: "Adicionar permissões a um grupo existente",
    description:
      "Exige a permissão user.manage. Permissões que o grupo já tem são ignoradas.",
  })
  @ApiOkResponse({ type: PermissionGroupDto })
  @ApiParam({ name: "id", description: "ID do grupo de permissão." })
  @ApiNotFoundResponse({ description: "Grupo não encontrado." })
  @ApiBadRequestResponse({
    description: "ID inválido, lista vazia ou permissão inexistente.",
  })
  async addPermissions(
    @Param("id") id: string,
    @Body() body: AddPermissionsRequestBodyDTO,
  ): Promise<PermissionGroupDto> {
    const params = this.isValid({ id }, this.idSchema);
    const { permissions } = this.isValid(
      { ...body },
      this.addPermissionsSchema,
    );

    return await this.permissionGroupApplication.addPermissions(
      params.id,
      permissions,
    );
  }

  private idSchema = z.object({
    id: z.string().uuid({ message: "ID do grupo inválido" }),
  });

  private addPermissionsSchema = z.object({
    permissions: z
      .array(z.string().trim().min(1))
      .min(1, { message: "Informe ao menos uma permissão" }),
  });

  private createSchema = z.object({
    name: z
      .string()
      .trim()
      .min(1, { message: "Informe o nome do grupo" })
      .max(191),
    description: z.string().trim().max(191).nullish(),
    permissions: z
      .array(z.string().trim().min(1))
      .min(1, { message: "Informe ao menos uma permissão" }),
  });
}
