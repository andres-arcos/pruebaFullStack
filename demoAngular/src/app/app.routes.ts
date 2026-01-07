import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'clientes', 
    loadComponent: () => import('./components/cliente-list/cliente-list.component').then(m => m.ClienteListComponent)
  },
  { 
    path: 'cuentas',
    loadComponent: () => import('./components/cuenta-list/cuenta-list.component').then(m => m.CuentaListComponent)
  },
  { 
    path: 'movimientos',
    loadComponent: () => import('./components/movimiento-list/movimiento-list.component').then(m => m.MovimientoListComponent)
  },
  { path: '', redirectTo: '/clientes', pathMatch: 'full' },
  { path: '**', redirectTo: '/clientes' }
];
