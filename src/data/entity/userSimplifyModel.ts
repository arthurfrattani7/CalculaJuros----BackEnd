// Usuário autenticado: o que fica em request.user. Nunca inclui a senha.
export interface UserSimplify {
  id: string;
  name: string;
  email: string;
}
