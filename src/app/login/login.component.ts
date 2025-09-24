import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ]
})
export class LoginComponent {
  username = '';
  password = '';
  formError = '';

  constructor(private router: Router) {}

  login() {
    this.formError = '';

    if (!this.username || !this.password) {
      this.formError = 'Username and password are required.';
      return;
    }

    if (!this.isPasswordValid(this.password)) {
      this.formError = 'Password must include uppercase, lowercase, number, and special character.';
      return;
    }

    // For example, accept any valid input for demo purposes
    alert('Login successful!');
    
    // Ideally, save auth state here (e.g. token)
    localStorage.setItem('isLoggedIn', 'true');

    this.router.navigate(['/dashboard']);
  }

  isPasswordValid(password: string): boolean {
    const upper = /[A-Z]/.test(password);
    const lower = /[a-z]/.test(password);
    const number = /[0-9]/.test(password);
    const special = /[\W_]/.test(password);
    return upper && lower && number && special;
  }
}
