import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { AuthDomain } from "domain/services/auth.domain";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private authDomain: AuthDomain,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{ user: UserSimplify }>();

    const required = this.reflector.getAllAndMerge<string[]>("permissions", [
      context.getClass(),
      context.getHandler(),
    ]);

    if (!required?.length) return true;

    const permissions = await this.authDomain.getPermissionsByUserId(
      request.user.id,
    );

    return required.every((permission) => permissions.includes(permission));
  }
}
