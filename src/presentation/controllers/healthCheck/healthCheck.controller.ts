import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HealthCheckService, HealthCheck, PrismaHealthIndicator } from '@nestjs/terminus';
import { PrismaService } from 'data/providers/db/prismaService';

@ApiTags('Health Check')
@Controller('health')
export class HealthCheckController {
  constructor(
    private health: HealthCheckService,
    private prisma: PrismaHealthIndicator,
    private db: PrismaService,
  ) {}

  // Liveness: só confirma que o processo responde.
  @Get('live')
  live() {
    return { status: 'ok' };
  }

  // Readiness: só o banco.
  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() => this.prisma.pingCheck('database', this.db, { timeout: 3000 })]);
  }

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([() => this.prisma.pingCheck('database', this.db)]);
  }
}
