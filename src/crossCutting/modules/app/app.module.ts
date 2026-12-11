import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { env } from 'process';
import { DomainModule } from 'domain/domain.module';
import { PresentationModule } from 'presentation/presentation.module';
import { ApplicationModule } from 'application/application.module';
import { ValidateModule } from 'validate/validate.module';
import { DBModule } from 'data/repositories/modules/db.module';
import { HealthCheckModule } from '../healthCheck/healthCheck.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PresentationModule,
    ApplicationModule,
    DomainModule,
    ValidateModule,
    DBModule,
    HealthCheckModule,
    JwtModule.register({
      global: true,
      secret: env.JWT_SECRET_AUTH,
      signOptions: { expiresIn: env.JWT_EXPIRES_IN_AUTH as never },
    }),
  ],
})
export class AppModule {}
