import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

// Limita as tentativas por e-mail (no login) ou por token, e não só por IP:
// atrás do proxy todas as requisições chegam com o mesmo IP.
@Injectable()
export class AuthThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(request: { body?: { email?: unknown; token?: unknown }; ip?: string }): Promise<string> {
    const key = request.body?.email ?? request.body?.token;

    return typeof key === 'string' && key.length > 0 ? key : (request.ip ?? '');
  }
}
