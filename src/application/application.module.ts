import { Global, Module } from '@nestjs/common';
import { AuthApplication } from './applications/auth.application';

@Global()
@Module({
  exports: [AuthApplication],

  providers: [AuthApplication],
})
export class ApplicationModule {}
