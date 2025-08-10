import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './auth/home/home';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
{ path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard-module').then(m => m.DashboardModule),
    canActivate: [AuthGuard]
  },
];
