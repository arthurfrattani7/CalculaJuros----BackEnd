import { Global, Module } from "@nestjs/common";
import { AuthApplication } from "./applications/auth.application";
import { CustomerApplication } from "./applications/customer.application";
import { UserApplication } from "./applications/user.application";

@Global()
@Module({
  exports: [AuthApplication, CustomerApplication, UserApplication],

  providers: [AuthApplication, CustomerApplication, UserApplication],
})
export class ApplicationModule {}
