import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from './shared/users/auth.service';
import { Role } from './shared/users/users.model';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthenticationService);
  const router = inject(Router);

  const user = authService.currentUser();

  if (user?.role === Role.Admin) {
    return true;
  }

  return router.createUrlTree(['/home']);
};