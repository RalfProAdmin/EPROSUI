import { Component, OnInit } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-login',
  standalone: false,
  templateUrl: './employee-login.html',
  styleUrl: './employee-login.css',
})
export class EmployeeLogin implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    // This perfectly matches your expected JSON payload
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          this.isLoading = false;
          
          // Route them based on their role
          const role = this.authService.getUserRole();
            this.router.navigate(['/admin/dashboard']);
            // If a standard candidate accidentally logs in here
        },
        error: (err) => {
          this.isLoading = false;
          // Display error to the user (e.g., 401 Unauthorized)
          this.errorMessage = 'Invalid email or password. Please try again.';
          console.error('Login failed', err);
        }
      });
    }
  }
}