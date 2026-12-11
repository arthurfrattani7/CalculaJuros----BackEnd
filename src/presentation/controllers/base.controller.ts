import { BadRequestException } from "@nestjs/common";
import { ZodError, ZodType } from "zod";

export class BaseController {
  public isValid<P = unknown>(props: P, schema: ZodType): P {
    try {
      return schema.parse(props) as P;
    } catch (error) {
      const issue = error instanceof ZodError ? error.issues[0] : undefined;
      throw new BadRequestException(issue ?? "Requisição inválida");
    }
  }
}
