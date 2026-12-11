import { Body, Controller, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { PermissionApplication } from "application/applications/permission.application";
import { BaseController } from "presentation/controllers/base.controller";
import { Auth } from "presentation/decorators/auth.decorator";
import { CreatePermissionRequestBodyDTO } from "presentation/request/permission/permissionRequest.dto";
import { PermissionDto } from "presentation/response/models/permission/permission.dto";
import { z } from "zod";

@Controller("permission")
@ApiTags("Permission")
export class PermissionController extends BaseController {
  constructor(private readonly permissionApplication: PermissionApplication) {
    super();
  }

  private createSchema = z.object({
    name: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, { message: "Informe o código da permissão" })
      .max(191)
      .regex(/^[a-z0-9]+([._-][a-z0-9]+)*$/, {
        message:
          "Use letras minúsculas, números e . _ - (ex.: customer.manage)",
      }),
    description: z.string().trim().max(191).nullish(),
  });

  @Post()
  @Auth("user.manage")
  @ApiOperation({
    summary: "Criar uma permissão",
    description:
      "Exige a permissão user.manage. O código é gravado em minúsculas.",
  })
  @ApiCreatedResponse({ type: PermissionDto })
  @ApiConflictResponse({ description: "Permissão já cadastrada." })
  @ApiBadRequestResponse({ description: "Nome da permissão inválido." })
  async create(
    @Body() body: CreatePermissionRequestBodyDTO,
  ): Promise<PermissionDto> {
    const { name, description } = this.isValid({ ...body }, this.createSchema);

    return await this.permissionApplication.create(name, description);
  }
}
