import {Component, inject, OnInit} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatLabel} from '@angular/material/form-field';
import { MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { MatInputModule} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import {AuthentificationService} from '../service/authentification.service';
import {MatIcon} from '@angular/material/icon';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatButton, MatCardModule, MatLabel, FormsModule, MatInputModule, MatIconButton, MatIcon, RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [AuthentificationService]
})
export class LoginComponent implements OnInit {

  private FormBuilder = inject(FormBuilder);

  loginForm : FormGroup;
  hidePassword: boolean = true;

  constructor(private fb : FormBuilder, private authService : AuthentificationService){
    this.loginForm = this.FormBuilder.group({
    email: ['',  [Validators.required, Validators.email]],
    password: ['', Validators.required]
  })
  }

  ngOnInit(){}

  //Quand on soumet le formulaire on appelle le service d'authentification
  soumettre() {
    if(this.loginForm.valid){
      const { email, password } = this.loginForm.value;
      this.authService.login(email, password);
    }
  }
  // Pour cacher le mot de passe.
  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }
}
