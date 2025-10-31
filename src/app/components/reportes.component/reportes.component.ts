import { Component, OnInit } from '@angular/core';
import { BeneficiarioService } from '../../beneficiarios/beneficiario.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartModule } from 'primeng/chart';
import { RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-reportes.component',
  imports: [CommonModule, FormsModule,ChartModule,RouterModule],
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.css',
})
export class ReportesComponent  implements OnInit {
  chartData: any;
  chartOptions: any;
  totalPorEstado: { estadoPago: string; cantidad: number }[] = [];

  constructor(private service: BeneficiarioService) {}

  ngOnInit(): void {
    this.loadReportData();
  }

  // -----------------------------------------------------------------
  // 🔹 FUNCIÓN PRIVADA PARA LEER EL ERROR 500
  // -----------------------------------------------------------------
  private logErrorBlob(err: HttpErrorResponse, customMessage: string) {
    if (err.error instanceof Blob && err.error.type === 'text/plain') {
      // Si el error es un Blob de texto (nuestro error 500 de C#)
      const reader = new FileReader();
      reader.onload = () => {
        // Leemos el texto dentro del Blob y lo mostramos
        const errorText = reader.result as string;
        console.error(customMessage, errorText, err);
      };
      reader.readAsText(err.error);
    } else {
      // Si es otro tipo de error
      const errorMsg = err.error || err.message || 'Error desconocido';
      console.error(customMessage, errorMsg, err);
    }
  }
  // -----------------------------------------------------------------

  loadReportData() {
    this.service.getResumenPorEstado().subscribe({
      next: (data) => {
        this.totalPorEstado = data;
        this.renderChart();
      },
      error: (err: HttpErrorResponse) => { // <-- Tipo de error
        this.logErrorBlob(err, '¡ERROR AL OBTENER REPORTES!');
      }
    });
  }

  renderChart() {
    // ... (código sin cambios) ...
    const labels = this.totalPorEstado.map(x => x.estadoPago);
    const values = this.totalPorEstado.map(x => x.cantidad);

    this.chartData = {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: ['#42a5f5', '#66bb6a', '#ef5350'],
          hoverBackgroundColor: ['#64b5f6', '#81c784', '#e57373']
        }
      ]
    };

    this.chartOptions = {
      plugins: {
        legend: {
          labels: { color: '#333' }
        }
      }
    };
  }

  exportToExcel() {
    console.log('Iniciando exportación a Excel...');
    this.service.exportExcel().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ReporteBeneficiarios.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err: HttpErrorResponse) => { // <-- Tipo de error
        this.logErrorBlob(err, '¡ERROR AL EXPORTAR EXCEL!');
      }
    });
  }

  exportToPdf() {
    console.log('Iniciando exportación a PDF...');
    this.service.exportPdf().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ReporteBeneficiarios.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err: HttpErrorResponse) => { // <-- Tipo de error
        this.logErrorBlob(err, '¡ERROR AL EXPORTAR PDF!');
      }
    });
  }
}