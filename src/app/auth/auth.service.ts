import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../dtos/auth-response.dto';
import { AuthRequest } from '../dtos/auth-request.dto';



@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7161/api/Auth';

  constructor(private http: HttpClient) {}

  // 🔹 Iniciar sesión
  login(req: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, req).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('username', res.username);
        localStorage.setItem('role', res.role);
      })
    );
  }

  // 🔹 Registrar usuario
  register(req: AuthRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, req);
  }

  // 🔹 Obtener token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // 🔹 Verificar si está autenticado
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  // 🔹 Cerrar sesión
  logout(): void {
    localStorage.clear();
  }
}
