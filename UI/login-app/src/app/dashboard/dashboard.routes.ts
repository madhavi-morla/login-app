// src/app/dashboard/dashboard.routes.ts
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard';
import { Listings } from './listings/listings';


export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'listings',
    component: Listings
  }
];
