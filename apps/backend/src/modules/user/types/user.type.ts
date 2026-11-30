import { UserRole } from "../../../plugins/auth.plugin.js";

export interface UserRecord {
  id: number;
  username: string;
  password_hash: string;
  full_name: string;
  role: "admin" | "operator" | "viewer";
  status: "active" | "inactive" | "locked";
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
}

export interface CreateUserData {
  username: string;
  password_hash: string;
  full_name: string;
  role: "admin" | "operator" | "viewer";
}

export interface UserAuth{
  sub: string;
  username: string;
  role: UserRole;
  iss: string;
}
