import { Component, OnInit } from '@angular/core';
import { UsuarioDto } from '../../dtos/usuario.dto';
import { AuthService } from '../../auth/auth.service';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-navbar.component',
  imports: [CommonModule, RouterLink,RouterOutlet],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
   usuario?: Usuario | null;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Recupera los datos del usuario desde localStorage
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');
    if (username) {
      this.usuario = {
        username,
        role: role || 'User'
      };
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.auth.isAuthenticated();
  }
}