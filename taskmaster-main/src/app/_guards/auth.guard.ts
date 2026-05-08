import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthentificationService } from '../service/authentification.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthentificationService);
  const router = inject(Router);

  // Si l'utilisateur est déjà connecté, on le redirige vers /home
  if (authService.checkLoginStatus()) {
    router.navigate(['/home']);
    return false;
  }

  return true;
};
