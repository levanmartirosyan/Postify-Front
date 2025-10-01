import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const routeGuard: CanActivateFn = (route, state) => {
  const token = sessionStorage.getItem('psy-token');
  const router = inject(Router);
  if (!token) {
    router.navigate(['/']);
    return false;
  }
  return true;
};
