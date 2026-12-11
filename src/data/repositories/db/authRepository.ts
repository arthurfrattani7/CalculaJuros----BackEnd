import { Injectable } from "@nestjs/common";
import { MapperRepository } from "data/mapper/mapper";
import { PrismaService } from "data/providers/db/prismaService";
import { LoginCredentials } from "data/entity/loginCredentialsModel";
import { SelectLoginQuery } from "data/repositories/db/queries/select/selectLoginQuery";

@Injectable()
export class AuthRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperRepository,
  ) {}

  async getCredentialsByEmail(email: string): Promise<LoginCredentials | null> {
    const login = await this.prisma.user.findUnique({
      where: { email },
      select: SelectLoginQuery,
    });
    return this.mapper.loginToCredentials(login);
  }
}
