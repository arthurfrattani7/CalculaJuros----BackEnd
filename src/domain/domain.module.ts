import { Global, Module } from '@nestjs/common';
import { AuthDomain } from './services/auth.domain';
import { UserDomain } from './services/user.domain';
import { PermissionGroupDomain } from './services/permissionGroup.domain';
import { PermissionDomain } from './services/permission.domain';

@Global()
@Module({
  exports: [AuthDomain, UserDomain, PermissionGroupDomain, PermissionDomain],

  providers: [AuthDomain, UserDomain, PermissionGroupDomain, PermissionDomain],
})
export class DomainModule {}
