import { inject, Injectable } from '@angular/core';
import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';


export function isAuthenticated(): CanActivateFn {
  return (route, state) => {
      const authService = inject(AuthService);
      const router = inject(Router);
      const token = authService.getToken(); 
      if (!token) {
        return router.parseUrl('/login'); // User is not authenticated
      } else {
        return true; // User is authenticated
      }
    }
  
}

export function UserIsNotAuthenticated(): CanActivateFn {
  return (route) => {
      const authService = inject(AuthService);
      const router = inject(Router);
      const token = authService.getToken(); 
      if (token) {
        return router.parseUrl('/dashboard'); // User is authenticated
      }
      return true; // User is not authenticated
      
    }
  
}
