import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  name = '';
  email = '';
  password = '';
  confirm = '';
  message = '';

  constructor(private router: Router) {}

  register() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const strongPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!this.name || this.name.trim().length < 2) {
      this.message = 'Please enter your full name (min 2 chars)';
      return;
    }
    if (!emailRegex.test(this.email)) {
      this.message = 'Please enter a valid email';
      return;
    }
    if (!strongPass.test(this.password)) {
      this.message = 'Password must be 8+ chars with upper, lower and a number';
      return;
    }
    if (this.password !== this.confirm) {
      this.message = 'Passwords do not match';
      return;
    }
    const usersRaw = localStorage.getItem('users');
    const users: Array<{ name: string; email: string; password: string; subscribed?: boolean }> =
      usersRaw ? JSON.parse(usersRaw) : [];
    const exists = users.some((u) => u.email === this.email);
    if (exists) {
      this.message = 'Email already registered';
      return;
    }
    users.push({ name: this.name.trim(), email: this.email.trim(), password: this.password, subscribed: false });
    localStorage.setItem('users', JSON.stringify(users));
    this.router.navigateByUrl('/login');
  }
}
