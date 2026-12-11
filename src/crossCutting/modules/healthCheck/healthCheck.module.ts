import { Module } from "@nestjs/common";
import { TerminusModule } from "@nestjs/terminus";
import { PrismaService } from "data/providers/db/prismaService";
import { HealthCheckController } from "presentation/controllers/healthCheck/healthCheck.controller";

@Module({
  imports: [TerminusModule],
  controllers: [HealthCheckController],
  providers: [PrismaService],
})
export class HealthCheckModule {}
