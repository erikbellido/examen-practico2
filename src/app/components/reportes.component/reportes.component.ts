import { Component, OnInit } from '@angular/core';
import { BeneficiarioService } from '../../beneficiarios/beneficiario.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-reportes.component',
  imports: [CommonModule, FormsModule,ChartModule],
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.css',
})
export class ReportesComponent implements OnInit {
  chartData: any;
  chartOptions: any;
  totalPorEstado: { estadoPago: string; cantidad: number }[] = [];

  constructor(private service: BeneficiarioService) {}

  ngOnInit(): void {
    this.loadReportData();
  }

  loadReportData() {
    this.service.getResumenPorEstado().subscribe({
      next: (data) => {
        this.totalPorEstado = data;
        this.renderChart();
      },
      error: (err) => console.error('Error al obtener reportes', err)
    });
  }

  renderChart() {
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
    this.service.exportExcel().subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ReporteBeneficiarios.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  exportToPdf() {
    this.service.exportPdf().subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ReporteBeneficiarios.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}