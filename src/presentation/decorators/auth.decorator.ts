import { SetMetadata, UseGuards, applyDecorators } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { UserRole } from "domain/enums/UserRole";
import { RolesGuard } from "presentation/guards/roles.guard";

export function Auth(...roles: UserRole[]) {
  return applyDecorators(
    SetMetadata("roles", roles),
    UseGuards(AuthGuard(), RolesGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: "Unauthorized" }),
    ApiForbiddenResponse({ description: "Sem o perfil necessário" }),
  );
}
