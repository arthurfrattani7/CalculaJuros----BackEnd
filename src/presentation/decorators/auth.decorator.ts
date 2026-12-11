import { UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

export function Auth() {
  return applyDecorators(UseGuards(AuthGuard()), ApiBearerAuth(), ApiUnauthorizedResponse({ description: 'Unauthorized' }));
}
