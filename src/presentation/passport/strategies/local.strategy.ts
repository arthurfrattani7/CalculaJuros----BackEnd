import { ExtractJwt, Strategy } from "passport-jwt";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { z, ZodError } from "zod";
import { UserSimplify } from "data/entity/userSimplifyModel";
import { UserRepository } from "data/repositories/db/userRepository";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
  constructor(private readonly userRepository: UserRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET_AUTH!,
    });
  }

  private jwtPayloadSchema = z.object({
    id: z.string().uuid({ message: "ID inválido no token JWT" }),
  });

  async validate(payload: unknown): Promise<UserSimplify> {
    try {
      const data = this.jwtPayloadSchema.parse(payload);

      const user = await this.userRepository.getUserById(data.id);

      if (!user) throw new UnauthorizedException("Usuário não encontrado");
      if (!user.isActive) throw new UnauthorizedException("Usuário inativo");

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
    } catch (error) {
      if (error instanceof ZodError) {
        const issueMessage = error.issues[0].message;

        throw new UnauthorizedException(issueMessage);
      }

      throw new UnauthorizedException(error);
    }
  }
}
