import { Global, Module } from "@nestjs/common";
import { AuthApplication } from "./applications/auth.application";
import { UserApplication } from "./applications/user.application";
import { PermissionGroupApplication } from "./applications/permissionGroup.application";
import { PermissionApplication } from "./applications/permission.application";

@Global()
@Module({
  exports: [
    AuthApplication,
    UserApplication,
    PermissionGroupApplication,
    PermissionApplication,
  ],

  providers: [
    AuthApplication,
    UserApplication,
    PermissionGroupApplication,
    PermissionApplication,
  ],
})
export class ApplicationModule {}
