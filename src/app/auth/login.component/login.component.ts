  import { CommonModule } from '@angular/common';
  import { Component } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { AuthService } from '../auth.service';
  import { Router } from '@angular/router';
  import { AuthRequest } from '../../dtos/auth-request.dto';

  @Component({
    selector: 'app-login.component',
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css',
  })
  export class LoginComponent {
    username = '';
    password = '';
    error = '';

    constructor(private authService: AuthService, private router: Router) {}

    onLogin() {
      const req: AuthRequest = { username: this.username, password: this.password };

      this.authService.login(req).subscribe({
        next: () => {
          this.router.navigate(['/beneficiarios']);
        },
        error: () => {
          this.error = 'Credenciales incorrectas. Intenta de nuevo.';
        }
      });
    }
  }