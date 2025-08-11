import { Component, ViewChild } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [MatInputModule, MatCardModule, FormsModule, ReactiveFormsModule,CommonModule,MatIconModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

@ViewChild('formDirective') loginformDirective: any; // Reference to the form directive for resetting the form errors from mat-error fields
  loginForm !: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Define the form group for login
  this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value.username!, this.loginForm.value.password!).subscribe({
        next: (res) => {
          this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      if (err.status === 500) {
        this.errorMessage = 'Internal server error. Please try again later.'; // Handle server error
      } else if (err.status === 401) {
        this.errorMessage = 'Invalid username or password. Please try again.'; // Handle unauthorized access
      } else if (err.status === 0) {
        this.errorMessage = 'Network error. Please check your internet connection.'; // Handle network
      }
      }
  }) } else {
      console.error('Form is invalid');
      this.errorMessage = 'Please fill in all required fields.';
    }
    this.loginformDirective.resetForm(); // Reset the form directive to clear errors
    this.loginForm.reset(); // Reset the form values
  }
}
