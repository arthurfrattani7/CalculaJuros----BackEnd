import { Global, Module } from '@nestjs/common';

// Registre aqui os services de domínio (ex.: UserDomain), nos dois arrays.
@Global()
@Module({
  exports: [],

  providers: [],
})
export class DomainModule {}
