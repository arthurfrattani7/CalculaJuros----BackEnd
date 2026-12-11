import { Global, Module } from '@nestjs/common';

// Registre aqui as applications (ex.: UserApplication), nos dois arrays.
@Global()
@Module({
  exports: [],

  providers: [],
})
export class ApplicationModule {}
