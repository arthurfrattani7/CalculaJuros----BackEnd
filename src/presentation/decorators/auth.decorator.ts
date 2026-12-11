import { SetMetadata, UseGuards, applyDecorators } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { PermissionsGuard } from "presentation/guards/permissions.guard";

export function Auth(...permissions: string[]) {
  return applyDecorators(
    SetMetadata("permissions", permissions),
    UseGuards(AuthGuard(), PermissionsGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: "Unauthorized" }),
    ApiForbiddenResponse({ description: "Sem a permissão necessária" }),
  );
}
