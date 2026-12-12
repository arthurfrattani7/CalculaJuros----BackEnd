import {
  ArgumentsHost,
  Catch,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import { BaseExceptionFilter } from "@nestjs/core";
import { Prisma } from "../../../generated/prisma/client";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    if (exception.code === "P2002")
      return super.catch(new ConflictException("Registro já cadastrado"), host);

    if (exception.code === "P2025")
      return super.catch(
        new NotFoundException("Registro não encontrado"),
        host,
      );

    return super.catch(exception, host);
  }
}
