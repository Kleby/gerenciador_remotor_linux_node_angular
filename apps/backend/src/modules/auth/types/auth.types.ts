import { UserRole } from "../../../plugins/auth.plugin.js";

export interface AuthenticatedUser {
  id: number;
  username: string;
  fullName: string;
  role: UserRole;
}

export interface LoginResponse {
    acessToken: string;
    user: AuthenticatedUser; 
}