import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthentificationService } from '../service/authentification.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthentificationService);
  const router = inject(Router);

  // Si l'utilisateur est un membre, on bloque l'accès
  if (authService.getCurrentUser()?.role === 'Membre') {
    router.navigate(['/forbidden']);
    return false;
  }

  // Sinon, accès autorisé
  return true;
};
