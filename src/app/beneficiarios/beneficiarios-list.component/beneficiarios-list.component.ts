  import { Component, OnInit } from '@angular/core';
  import { Beneficiario } from '../../models/beneficiario.model';
  import { BeneficiarioService } from '../beneficiario.service';
  import { Router, RouterModule } from '@angular/router';
  import { FormsModule } from '@angular/forms';
  import { CommonModule } from '@angular/common';

  @Component({
    selector: 'app-beneficiarios-list',
    imports: [FormsModule,CommonModule,RouterModule],
    templateUrl: './beneficiarios-list.component.html',
    styleUrl: './beneficiarios-list.component.css',
  })
  export class BeneficiariosListComponent implements OnInit {
    beneficiarios: Beneficiario[] = [];
    distritoFiltro = '';
    estadoPagoFiltro = '';

    constructor(private service: BeneficiarioService, private router: Router) {}

    ngOnInit() {
      this.loadData();
    }

    loadData() {
      this.service.getAll(this.distritoFiltro, this.estadoPagoFiltro).subscribe({
        next: data => (this.beneficiarios = data),
        error: err => console.error('Error al cargar beneficiarios', err)
      });
    }

    aplicarFiltros() {
      this.loadData();
    }

    limpiarFiltros() {
      this.distritoFiltro = '';
      this.estadoPagoFiltro = '';
      this.loadData();
    }

    nuevo() {
      this.router.navigate(['/beneficiarios/nuevo']);
    }

    editar(id: number) {
      this.router.navigate(['/beneficiarios/editar', id]);
    }

    eliminar(id: number) {
      if (confirm('¿Desea eliminar este beneficiario?')) {
        this.service.delete(id).subscribe({
          next: () => this.loadData(),
          error: err => console.error('Error al eliminar', err)
        });
      }
    }
  }
