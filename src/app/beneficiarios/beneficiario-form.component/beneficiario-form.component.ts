import { Component, OnInit } from '@angular/core';
import { Beneficiario } from '../../models/beneficiario.model';
import { BeneficiarioService } from '../beneficiario.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-beneficiario-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './beneficiario-form.component.html',
  styleUrl: './beneficiario-form.component.css',
})
export class BeneficiarioFormComponent implements OnInit {
  beneficiario: Beneficiario = {
    dni: '',
    nombres: '',
    edad: 0,
    direccion: '',
    distrito: '',
    estadoPago: 'PENDIENTE'
  };
  isEdit = false;

  constructor(
    private service: BeneficiarioService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.service.getById(+id).subscribe({
        next: data => (this.beneficiario = data),
        error: err => console.error('Error cargando beneficiario', err)
      });
    }
  }

  save() {
    if (this.isEdit && this.beneficiario.id) {
      this.service.update(this.beneficiario.id, this.beneficiario).subscribe({
        next: () => this.router.navigate(['/beneficiarios']),
        error: err => console.error('Error al actualizar', err)
      });
    } else {
      this.service.create(this.beneficiario).subscribe({
        next: () => this.router.navigate(['/beneficiarios']),
        error: err => console.error('Error al crear', err)
      });
    }
  }
}