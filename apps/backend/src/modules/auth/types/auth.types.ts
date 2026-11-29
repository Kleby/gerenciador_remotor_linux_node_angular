export interface AuthenticatedUser {
  id: number;
  username: string;
  fullName: string;
  role: 'admin' | 'operator' | 'viewer';
}

export interface LoginResponse {
    acessToken: string;
    user: AuthenticatedUser; 
}