import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth-service';
import { MatMenuModule } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, CommonModule, MatMenuModule, MatIcon],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

private authService = inject(AuthService);
private router = inject(Router);
user$ = this.authService.user$;

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

   goToHome() {
    this.router.navigate(['/']);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}






