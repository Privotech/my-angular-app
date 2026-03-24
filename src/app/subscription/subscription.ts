import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-subscription',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './subscription.html',
  styleUrl: './subscription.css',
})
export class Subscription {
  selectedPlan: 'basic' | 'pro' | 'elite' = 'pro';

  constructor(private router: Router) {}

  subscribe() {
    const currentRaw = localStorage.getItem('currentUser');
    if (!currentRaw) {
      this.router.navigateByUrl('/login');
      return;
    }
    const current = JSON.parse(currentRaw);
    current.subscribed = true;
    current.plan = this.selectedPlan;
    localStorage.setItem('currentUser', JSON.stringify(current));

    const usersRaw = localStorage.getItem('users');
    const users: Array<{ name: string; email: string; password: string; subscribed?: boolean; plan?: string }> =
      usersRaw ? JSON.parse(usersRaw) : [];
    const idx = users.findIndex((u) => u.email === current.email);
    if (idx >= 0) {
      users[idx].subscribed = true;
      users[idx].plan = this.selectedPlan;
      localStorage.setItem('users', JSON.stringify(users));
    }
    this.router.navigateByUrl('/');
  }
}
