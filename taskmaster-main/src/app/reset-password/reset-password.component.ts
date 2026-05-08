import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthentificationService } from '../service/authentification.service';
import { Router } from '@angular/router';
import {MatFormField, MatLabel, MatSuffix} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css'],
  imports: [
    ReactiveFormsModule,
    MatLabel,
    MatInput,
    MatButton,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatSuffix
  ]
})
export class ResetPasswordComponent implements OnInit {
  resetForm!: FormGroup;
  emailVerified: boolean = false;
  emailNotFound: boolean = false;
  hidePassword: boolean = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthentificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialise le form group
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required],],
      confirmPassword: ['', [Validators.required]],
    });
  }

  // Fonction pour reinitialiser le mot de poasse.
  resetPassword(): void {
    if (this.resetForm.invalid) {
      return;
    }

    const email = this.resetForm.get('email')?.value;
    const newPassword = this.resetForm.get('newPassword')?.value;
    const confirmPassword = this.resetForm.get('confirmPassword')?.value;

    if (!this.emailVerified) {
      this.verifyEmail(email);
    } else if (newPassword === confirmPassword) {
      // Trouve l'utilisateur avec son email
      this.authService.findUserByEmail(email).subscribe((user) => {
        if (user) {
          this.authService.updateUser({ ...user, password: newPassword }).subscribe(() => {
            alert('Mot de passe réinitialisé avec succès');
            this.router.navigate(['/home']);
          });
        } else {
          alert('L\'email fourni est incorrect.');
        }
      });
    } else {
      alert('Les mots de passe ne correspondent pas.');
    }
  }

  // Verification de l'email
  verifyEmail(email: string): void {
    this.authService.getUsers().subscribe((users) => {
      const user = users.find((u) => u.email === email);

      if (user) {
        this.emailVerified = true;
        this.emailNotFound = false;
        console.log('Email verified');
      } else {
        this.emailNotFound = true;
        this.emailVerified = false;
        console.log('Email not found');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }
}
