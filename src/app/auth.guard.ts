import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const current = localStorage.getItem('currentUser');
  if (!current) {
    router.navigateByUrl('/login');
    return false;
  }
  try {
    const parsed = JSON.parse(current);
    if (parsed && parsed.email) return true;
  } catch {}
  router.navigateByUrl('/login');
  return false;
};
