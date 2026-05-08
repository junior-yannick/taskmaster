import { Inject } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { MatOptionModule } from '@angular/material/core';
import { RegisterService } from '../service/register.service';
import { AuthentificationService } from '../service/authentification.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import {NgClass} from '@angular/common';
import {Member} from '../_model/member';
import { Location } from '@angular/common';

@Component({
  selector: 'app-sign-up',
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatButton, MatCardModule, MatLabel, FormsModule, MatInputModule, MatIconButton, MatIcon, RouterLink, MatOptionModule, MatSelectModule, NgClass
  ],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css'],
  providers: [RegisterService]
})
export class SignUpComponent implements OnInit {

  registerForm: FormGroup;
  hidePassword: boolean = true;
  isUpdateMode: boolean = false;
  user: Member | null = null;
  userId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private registerService: RegisterService,
    @Inject(AuthentificationService) private authService: AuthentificationService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      address: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      role: ['', Validators.required],
    }, { validators: this.passwordsMatchValidator });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['update'] === 'true') {
        this.isUpdateMode = true;
        const user = this.authService.getCurrentUser();
        if (user) {
          this.user = user;  // Récupère les données de l'utilisateur connecté
          this.userId = user.id;
          this.registerForm.patchValue({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            telephone: user.telephone,
            address: user.address,
            password: user.password,
            confirmPassword: user.password,
            role: user.role,
          });
        }
      }
    });
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }

  // Validator pour vérifier que les mots de passe correspondent
  passwordsMatchValidator(formGroup: FormGroup) {
    const password = formGroup.get('password');
    const confirmPassword = formGroup.get('confirmPassword');
    if (password?.value !== confirmPassword?.value) {
      confirmPassword?.setErrors({ mismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }
  }

  checkIfEmailExists(email: string): boolean {
    // Vérification si l'email existe déjà dans les utilisateurs stockés
    const existingMembers = JSON.parse(sessionStorage.getItem('members') || '[]');
    return existingMembers.some((member: Member) => member.email === email);
  }

  soumettre() {
    if (this.registerForm.valid) {
      const userData = this.registerForm.value;

      // Vérifier si l'email existe déjà
      if (this.checkIfEmailExists(userData.email) && !this.isUpdateMode) {
        alert('L\'email est déjà utilisé par un autre utilisateur.');
        return;
      }

      if (this.isUpdateMode && this.userId) {
        // Mise à jour du profil existant
        console.log("Le User"+ this.user)
        const updatedUser: Member = {
          id: this.userId,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          telephone: userData.telephone,
          address: userData.address,
          password: userData.password,
          selected: false,
          role: userData.role
        };

        this.authService.updateUser(updatedUser)
        sessionStorage.setItem('user', JSON.stringify(updatedUser));
        alert('Mise à jour réussie !');
        this.router.navigate(['/home']);
      } else {
        // Inscription d'un nouvel utilisateur
        this.registerService.register(this.registerForm.value).subscribe(
          (response) => {
            console.log('Inscription Réussie', response);
            alert('Votre Inscription a réussi !');

            this.router.navigate(['']);
          },
          (error) => {
            console.error('Erreur lors de l\'inscription', error);
            alert('Erreur lors de l\'inscription.');
          }
        );
      }
    } else {
      alert("Veuillez remplir tous les champs obligatoires.");
    }
  }

  onBackClick(): void {
    this.location.back();  // Retourne à la page précédente
  }

}
