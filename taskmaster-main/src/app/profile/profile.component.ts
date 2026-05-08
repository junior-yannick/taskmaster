import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthentificationService } from '../service/authentification.service';
import {MatCardContent, MatCardHeader} from '@angular/material/card';
import{MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatLabel} from '@angular/material/form-field';
import {Member} from '../_model/member';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-profile',

  templateUrl: './profile.component.html',
  imports: [
    MatCardHeader,
    MatCardContent,
    MatLabel,
    MatCardModule,
    MatInputModule,
    MatButton
  ],
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: Member | null = null;

  constructor(private authService: AuthentificationService, private router: Router) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.user = this.authService.getCurrentUser();
  }

  onEdit(): void {
    this.router.navigate(['/sign-up'], { queryParams: { update: 'true' } });
  }

  // Quand un utilisateur supprime son compte.
  onDelete(): void {
    if (this.user) {
      alert('Votre compte a été supprimé !');
      this.authService.logout();
      this.router.navigate(['/']);
    }
  }

  //Va déconnecter l'utilisateur.
  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

}
