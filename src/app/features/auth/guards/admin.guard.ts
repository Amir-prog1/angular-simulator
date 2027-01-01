import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {

  const authService: AuthService = inject(AuthService);
  const router: Router = inject(Router);

  const currentUser = authService.getCurrentUserValue();

  if (currentUser?.role === 'admin') {
    return true;
  }

  return router.createUrlTree(['/']);
};