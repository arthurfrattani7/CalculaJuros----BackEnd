import { Global, Module } from '@nestjs/common';

// Registre aqui as validações (ex.: UserValidate), nos dois arrays.
@Global()
@Module({
  exports: [],

  providers: [],
})
export class ValidateModule {}
