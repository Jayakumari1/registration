import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  password = '';
  private genericPassword = 'password123'; 

  constructor(private router: Router) {}

  login() {
    if (this.password === this.genericPassword) {
      sessionStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/register']);
    } else {
      alert('Invalid password!');
    }
  }
}