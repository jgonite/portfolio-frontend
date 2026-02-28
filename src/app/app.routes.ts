import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'import',
    loadComponent: () => import('./pages/import/import').then(m => m.Import)
  },
  {
    path: 'positions',
    loadComponent: () => import('./pages/positions/positions').then(m => m.Positions)
  },
  {
    path: 'asset/:ticker',
    loadComponent: () => import('./pages/asset-detail/asset-detail').then(m => m.AssetDetail)
  }
];
