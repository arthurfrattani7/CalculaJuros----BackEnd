import { UserRole } from "domain/enums/UserRole";

export interface UserSimplify {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
