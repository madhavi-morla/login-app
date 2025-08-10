import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Dashboard } from './dashboard';
import { Listings } from './listings/listings';
import { MatCardModule } from '@angular/material/card';
import { DASHBOARD_ROUTES } from './dashboard.routes';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    Dashboard,
    Listings,
    RouterModule.forChild(DASHBOARD_ROUTES)
  ],
  exports: [
    Dashboard,
    Listings
  ]
})
export class DashboardModule { }
