import { Global, Module } from "@nestjs/common";
import { AuthDomain } from "./services/auth.domain";
import { CustomerDomain } from "./services/customer.domain";
import { UserDomain } from "./services/user.domain";

@Global()
@Module({
  exports: [AuthDomain, CustomerDomain, UserDomain],

  providers: [AuthDomain, CustomerDomain, UserDomain],
})
export class DomainModule {}
