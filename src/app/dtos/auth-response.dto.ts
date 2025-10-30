export interface AuthResponse {
  token: string;
  username: string;
  role: string;
  expiration: string; // viene como ISO string
}
