import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { IAuthUser } from '../models/auth.interface';

export const adminGuard: CanActivateFn = () => {

  const authService: AuthService = inject(AuthService);
  const router: Router = inject(Router);

  const currentUser: IAuthUser | null = authService.getCurrentUserValue();

  if (currentUser?.role === 'admin') {
    return true;
  }

  return router.createUrlTree(['/']);
};