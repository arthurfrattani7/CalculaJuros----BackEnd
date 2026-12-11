import { UserModel } from './userModel';

export interface LoginCredentials {
  user: UserModel;
  groupName: string;
  permissions: string[];
}
