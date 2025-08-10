import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

export interface AuthUser {
  username: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 userSubject = new BehaviorSubject<AuthUser | null>(null); // Initialize with null
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private cookieService: CookieService) {
    // Initialize user subject by checking cookies - works when app reloads
    this.initializeUser();
    
  }

  initializeUser(){
    const username = this.cookieService.get('username'); // Check if user is already logged in by checking cookies
    const role = this.cookieService.get('role');
    if (username && role) {
      this.userSubject.next({ username, role }); // Set the user subject with existing user
    } else {
      this.userSubject.next(null); // No user logged in
    }
  }

  login(username: string, password: string): Observable<any>  {
    return this.http.post('/api/login', { username, password }).pipe(
      tap((res: any) => {
        console.log('Login successful:', res.user);
        this.userSubject.next(res.user); // Update user subject with logged-in user
        // Store user information in cookies
        this.cookieService.set('auth_token', res.token); // Store token
        this.cookieService.set('username', res.user.username);
        this.cookieService.set('role',res.user.role) // Store user details

      })
    );
  }

  getToken(): string {
    return this.cookieService.get('auth_token');
  }

  getUser(): string {
    return (this.cookieService.get('username'));
  }

  getRole(): string {
    return this.cookieService.get('role') || 'User';
  }

  logout() {
    // Clear cookies on logout
    this.cookieService.deleteAll();
    // Clear user subject on logout
    this.userSubject.next(null); // Clear user subject on logout
  }
}

