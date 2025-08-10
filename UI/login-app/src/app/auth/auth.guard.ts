import { Injectable } from '@angular/core';
import { CanActivate, Router, RouterLink } from '@angular/router';
import { AuthService } from './auth-service';


@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    // Check if the user is authenticated by checking the token
    const token = this.authService.getToken();
    if (token) return true;
    this.router.navigate(['/login']);
    return false;
  }
}