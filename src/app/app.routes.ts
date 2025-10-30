import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login.component/login.component';
import { NavbarComponent } from './components/navbar.component/navbar.component';
import { BeneficiariosListComponent } from './beneficiarios/beneficiarios-list.component/beneficiarios-list.component';
import { BeneficiarioFormComponent } from './beneficiarios/beneficiario-form.component/beneficiario-form.component';


export const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: NavbarComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'beneficiarios', component: BeneficiariosListComponent },
      { path: 'beneficiarios/nuevo', component: BeneficiarioFormComponent },
      { path: 'beneficiarios/editar/:id', component: BeneficiarioFormComponent },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./components/reportes.component/reportes.component').then((m) => m.ReportesComponent),
      },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
