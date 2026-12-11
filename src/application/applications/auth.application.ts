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
    const user = await this.authDomain.getUserByEmail(email);

    const isPasswordCorrect = await this.authDomain.isPasswordCorrect(
      password,
      user,
    );

    if (!user || !isPasswordCorrect)
      throw new UnauthorizedException("E-mail e/ou senha incorreto(s)");
    if (!user.isActive) throw new UnauthorizedException("Usuário desativado");

    return {
      token: this.jwtService.sign({ id: user.id }),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
