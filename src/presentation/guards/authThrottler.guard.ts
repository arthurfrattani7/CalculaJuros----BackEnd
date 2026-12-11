import { Injectable } from "@nestjs/common";
import { ThrottlerGuard } from "@nestjs/throttler";

@Injectable()
export class AuthThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(request: {
    body?: { email?: unknown; token?: unknown };
    ip?: string;
  }): Promise<string> {
    const key = request.body?.email ?? request.body?.token;

    return typeof key === "string" && key.length > 0 ? key : (request.ip ?? "");
  }
}
