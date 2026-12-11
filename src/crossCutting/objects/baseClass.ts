import { ZodType } from 'zod';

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
