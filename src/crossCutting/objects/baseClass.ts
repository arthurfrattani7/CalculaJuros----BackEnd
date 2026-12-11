import { ZodType } from 'zod';

/**
 * Classe base: valida as props com o schema do zod e copia o resultado
 * (já com defaults e coerções aplicados) para a própria instância.
 */
export class BaseClass<T = unknown> {
  constructor(props: T, schema: ZodType) {
    const result = schema.safeParse(props);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => `${issue.path.join('.') || '(raiz)'}: ${issue.message}`)
        .join('; ');
      throw new Error(`${this.constructor.name} inválido: ${details}`);
    }

    Object.assign(this, result.data);
  }
}
