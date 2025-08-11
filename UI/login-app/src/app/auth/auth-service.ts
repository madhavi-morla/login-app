import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap } from 'rxjs';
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
        const expiryDate = new Date();
        expiryDate.setHours(expiryDate.getHours() + 1);
        this.cookieService.set('auth_token', res.token,{expires: expiryDate}); // Store token
        this.cookieService.set('username', res.user.username, {expires: expiryDate}); // Store username
        this.cookieService.set('role',res.user.role, {expires: expiryDate}) // Store user details

      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Login error:', error.message);
        throw error; // Re-throw the error to be handled by the component
      })
    );
  }

  getToken(): string {
    return this.cookieService.get('auth_token');
  }


  logout() {
    // Clear cookies on logout
    this.cookieService.deleteAll();
    // Clear user subject on logout
    this.userSubject.next(null); // Clear user subject on logout
  }
}

