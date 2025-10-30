import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beneficiario } from '../models/beneficiario.model';

@Injectable({ providedIn: 'root' })
export class BeneficiarioService {
  private apiUrl = 'https://localhost:7161/api/Beneficiarios';

  constructor(private http: HttpClient) {}

  // ✅ Listar beneficiarios con filtros opcionales
  getAll(distrito?: string, estadoPago?: string): Observable<Beneficiario[]> {
    let params = new HttpParams();
    if (distrito) params = params.set('distrito', distrito);
    if (estadoPago) params = params.set('estadoPago', estadoPago);
    return this.http.get<Beneficiario[]>(this.apiUrl, { params });
  }

  // ✅ Obtener por ID
  getById(id: number): Observable<Beneficiario> {
    return this.http.get<Beneficiario>(`${this.apiUrl}/${id}`);
  }

  // ✅ Crear beneficiario
  create(data: Beneficiario): Observable<Beneficiario> {
    return this.http.post<Beneficiario>(this.apiUrl, data);
  }

  // ✅ Actualizar beneficiario
  update(id: number, data: Beneficiario): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  // ✅ Eliminar beneficiario
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ✅ Resumen por estado de pago (para reportes)
  getResumenPorEstado(): Observable<{ estadoPago: string; cantidad: number }[]> {
    return this.http.get<{ estadoPago: string; cantidad: number }[]>(`${this.apiUrl}/resumen/por-estado`);
  }

exportExcel(): Observable<Blob> {
  return this.http.get(`${this.apiUrl}/export/excel`, {
    responseType: 'blob'
  });
}

exportPdf(): Observable<Blob> {
  return this.http.get(`${this.apiUrl}/export/pdf`, {
    responseType: 'blob'
  });
}

}
