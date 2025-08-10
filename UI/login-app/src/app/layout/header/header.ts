import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs/internal/Observable';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, AuthUser } from '../../auth/auth-service';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule,CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  user$: Observable<AuthUser | null>;

  constructor(private authService: AuthService,private router: Router) {
    this.user$ = this.authService.user$;
  }

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

   goToHome() {
    this.router.navigate(['/']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}






