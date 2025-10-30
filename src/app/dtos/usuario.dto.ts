export interface UsuarioDto {
  id: number;
  username: string;
  nombreCompleto?: string;
  role: string;
  fechaCreacion: string; // formato ISO que viene del backend
}
