import { Component } from '@angular/core';
import {SearchBarComponent} from '../search-bar/search-bar.component';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {Member} from '../_model/member';
import {AuthentificationService} from '../service/authentification.service';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    SearchBarComponent,
    MatIcon,
    MatIconModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  toggleMenu() {
    // @ts-ignore
    document.getElementById("menu-list").classList.toggle("show-menu");
  }

  currentUser: Member | null = null;

  constructor(private authService: AuthentificationService) {}

  ngOnInit() {
    // Récupérer l'utilisateur connecté depuis sessionStorage ou un service
    this.currentUser = this.authService.getCurrentUser();
  }

}
