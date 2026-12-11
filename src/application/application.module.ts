import { Global, Module } from "@nestjs/common";
import { AuthApplication } from "./applications/auth.application";
import { UserApplication } from "./applications/user.application";

@Global()
@Module({
  exports: [AuthApplication, UserApplication],

  providers: [AuthApplication, UserApplication],
})
export class ApplicationModule {}
