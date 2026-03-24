import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  isLoggedIn = false;
  userName = '';
  subscribed = false;
  plan: 'basic' | 'pro' | 'elite' | '' = '';
  navOpen = false;

  constructor(private router: Router) {
    this.refreshUserFromStorage();
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.refreshUserFromStorage();
    this.router.navigateByUrl('/');
  }

  private refreshUserFromStorage() {
    const currentRaw = localStorage.getItem('currentUser');
    if (!currentRaw) {
      this.isLoggedIn = false;
      this.userName = '';
      this.subscribed = false;
      this.plan = '';
      return;
    }
    try {
      const current = JSON.parse(currentRaw);
      this.isLoggedIn = !!current?.email;
      this.userName = current?.name || '';
      this.subscribed = !!current?.subscribed;
      this.plan = (current?.plan as any) || '';
    } catch {
      this.isLoggedIn = false;
      this.userName = '';
      this.subscribed = false;
      this.plan = '';
    }
  }
}
