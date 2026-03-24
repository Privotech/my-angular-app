import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  message = '';

  constructor(private router: Router) {}

  submit() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(this.email)) {
      this.message = 'Please enter a valid email';
      return;
    }
    if (!this.password || this.password.length < 8) {
      this.message = 'Password must be at least 8 characters';
      return;
    }
    const usersRaw = localStorage.getItem('users');
    const users: Array<{ name: string; email: string; password: string; subscribed?: boolean }> =
      usersRaw ? JSON.parse(usersRaw) : [];
    const found = users.find((u) => u.email === this.email && u.password === this.password);
    if (!found) {
      this.message = 'Invalid email or password';
      return;
    }
    localStorage.setItem('currentUser', JSON.stringify({ name: found.name, email: found.email, subscribed: !!found.subscribed }));
    this.router.navigateByUrl('/');
  }
}
