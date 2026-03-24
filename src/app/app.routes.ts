import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  {
    path: 'signup',
    loadComponent: () => import('./signup/signup').then((m) => m.Signup),
  },
  {
    path: 'subscription',
    loadComponent: () => import('./subscription/subscription').then((m) => m.Subscription),
    canActivate: [() => import('./auth.guard').then((m) => m.authGuard)],
  },
  { path: '**', redirectTo: '' },
];
