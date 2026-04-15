import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../../core/services/user';
import { UserRegistrationDto } from '../../../core/models/user-registration.model';

@Component({
  selector: 'app-user-registration',
  standalone: false,
  templateUrl: './user-registration.html',
  styleUrl: './user-registration.css',
})
export class UserRegistration implements OnInit {
  registerForm!: FormGroup; // Use ! because it's initialized in ngOnInit
  selectedFile: File | null = null;
  isLoading = false;

  constructor(private fb: FormBuilder, private userService: User) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      currentRole: ['Fullstack Developer', Validators.required],
      totalExperience: [0, [Validators.required, Validators.min(0)]],
      keySkills: ['', Validators.required],
      summary: [''],
      // Note: If you don't have a Phone field in the HTML yet, 
      // you can remove the validator or set it as optional
      phoneNumber: [''], 
      terms: [true, Validators.requiredTrue] // Defaulted to true to match your UI
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onSubmit() {
    if (this.registerForm.valid && this.selectedFile) {
      this.isLoading = true;
      
      const formValues = this.registerForm.value;
      
      // Map form values to your DTO interface
      const registrationData: UserRegistrationDto = {
        fullName: `${formValues.firstName} ${formValues.lastName}`,
        email: formValues.email,
        password: formValues.password,
        currentRole: formValues.currentRole,
        totalExperience: formValues.totalExperience,
        summary: formValues.summary || `Professional in ${formValues.currentRole}`,
        keySkills: formValues.keySkills,
        resumeFile: this.selectedFile
      };

      this.userService.register(registrationData).subscribe({
        next: (res) => {
          this.isLoading = false;
          alert('User and Profile created successfully!');
          // Optional: Redirect to login or clear form
        },
        error: (err) => {
          this.isLoading = false;
          console.error("Registration Error", err);
          alert('Registration failed. Check console for details.');
        }
      });
    }
  }
}