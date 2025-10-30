export interface Beneficiario {
  id?: number;
  dni: string;
  nombres: string;
  edad: number;
  direccion: string;
  distrito: string;
  estadoPago: string;
  fechaRegistro?: string;
}
