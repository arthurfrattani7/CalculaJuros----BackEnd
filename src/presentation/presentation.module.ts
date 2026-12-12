import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { ThrottlerModule } from "@nestjs/throttler";
import { JwtStrategy } from "./passport/strategies/local.strategy";
import { AuthThrottlerGuard } from "./guards/authThrottler.guard";
import { AuthController } from "./controllers/auth/auth.controller";
import { CustomerController } from "./controllers/customer/customer.controller";
import { UserController } from "./controllers/user/user.controller";

const authStrategy = process.env.AUTH_STRATEGY ?? "jwt";

@Module({
  controllers: [AuthController, CustomerController, UserController],

  providers: [JwtStrategy, AuthThrottlerGuard],

  imports: [
    PassportModule.register({ defaultStrategy: authStrategy }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
  ],
})
export class PresentationModule {}
