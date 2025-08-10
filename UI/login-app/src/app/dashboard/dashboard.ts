import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth-service';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  userEmail: string | null = null;
  private authService = inject(AuthService); 
  private router = inject(Router);


  ngOnInit() {
    // Fetch the current user email from AuthService
    this.userEmail =  this.authService.getUser();
  } 

  navigateToListings() {
    this.router.navigate(['/dashboard/listings']);
  }

}
