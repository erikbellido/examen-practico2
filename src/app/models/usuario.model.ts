export interface Usuario {
  id?: number;
  username: string;
  passwordHash?: string;   // No se usa en el front, pero se deja opcional
  nombreCompleto?: string;
  role?: string;
  fechaCreacion?: string;  // ISO date string
}
