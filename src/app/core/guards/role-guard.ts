import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const roleGuard = (role: 'admin' | 'user'): CanActivateFn => () =>
  inject(Auth).session()?.role === role || inject(Router).createUrlTree(['/login']);