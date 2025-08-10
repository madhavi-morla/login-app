import { Component } from '@angular/core';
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
      console.error('Login failed:', err);
      this.errorMessage = 'Login failed. Please check your credentials and try again.';
    }
  }) } else {
      console.error('Form is invalid');
      this.errorMessage = 'Please fill in all required fields.';
    }
  }

  

}
