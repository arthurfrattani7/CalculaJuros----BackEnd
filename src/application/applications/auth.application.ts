import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { AuthDomain } from "domain/services/auth.domain";
import { LoginResponseDto } from "presentation/response/models/auth/login.dto";

@Injectable()
export class AuthApplication {
  constructor(
    private readonly authDomain: AuthDomain,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string): Promise<LoginResponseDto> {
    const credentials = await this.authDomain.getCredentialsByEmail(email);

    const isPasswordCorrect = await this.authDomain.isPasswordCorrect(
      password,
      credentials,
    );

    if (!credentials || !isPasswordCorrect)
      throw new UnauthorizedException("E-mail e/ou senha incorreto(s)");
    if (!credentials.user.isActive)
      throw new UnauthorizedException("Usuário desativado");

    return {
      token: this.jwtService.sign({ id: credentials.user.id }),
      user: {
        id: credentials.user.id,
        name: credentials.user.name,
        email: credentials.user.email,
        group: credentials.groupName,
        permissions: credentials.permissions,
      },
    };
  }
}
