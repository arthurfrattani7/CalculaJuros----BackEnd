import { Global, Module } from "@nestjs/common";
import { AuthDomain } from "./services/auth.domain";
import { UserDomain } from "./services/user.domain";

@Global()
@Module({
  exports: [AuthDomain, UserDomain],

  providers: [AuthDomain, UserDomain],
})
export class DomainModule {}
