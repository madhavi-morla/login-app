import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './auth/home/home';
import { isAuthenticated, UserIsNotAuthenticated } from './auth/auth.guard';
import { NoPageFoundComponent } from './layout/no-page-found-component/no-page-found-component';

export const routes: Routes = [
{ path: '', component: Home },
  { path: 'login', component: Login, canActivate: [UserIsNotAuthenticated()] },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard-module').then(m => m.DashboardModule),
    canActivate: [isAuthenticated()]
  },
  {  path: '**', component: NoPageFoundComponent } // Redirect to home for any unknown routes  
];
