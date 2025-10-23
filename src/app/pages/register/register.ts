import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api'; 

export const matchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const email = control.get('email');
  const confirmEmail = control.get('confirmEmail');
  
  if (email?.value !== confirmEmail?.value) {
    return { emailMismatch: true };
  }
  
  return null;
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css', './stepper.css'] 
})
export class RegisterComponent implements OnInit {
  registrationForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder, 
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.registrationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      state: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      confirmEmail: ['', Validators.required],
      subscribe: [true]
    }, { validators: matchValidator }); 
  }

  get f() { return this.registrationForm.controls; }

  onSubmit() {
    this.submitted = true;

    if (this.registrationForm.invalid) {
      return;
    }

   
    const apiData = {
      firstName: this.f['firstName'].value,
      lastName: this.f['lastName'].value,
      state: this.f['state'].value,
      email: this.f['email'].value,
      subscribe: this.f['subscribe'].value,
    };

    this.apiService.registerUser(apiData).subscribe({
      next: (response) => {
        
        this.router.navigate(['/complete']);
      },
      error: (error) => {
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again.');
      }
    });
  }
}