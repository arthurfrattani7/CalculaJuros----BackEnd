import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { UserRole } from "domain/enums/UserRole";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{ user: UserSimplify }>();

    const required = this.reflector.getAllAndMerge<UserRole[]>("roles", [
      context.getClass(),
      context.getHandler(),
    ]);

    if (!required?.length) return true;

    return required.includes(request.user.role);
  }
}
