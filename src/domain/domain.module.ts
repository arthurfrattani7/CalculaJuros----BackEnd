import { Global, Module } from '@nestjs/common';
import { AuthDomain } from './services/auth.domain';

@Global()
@Module({
  exports: [AuthDomain],

  providers: [AuthDomain],
})
export class DomainModule {}
