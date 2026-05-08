import {Component, OnInit} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {AuthentificationService} from '../service/authentification.service';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'app-menu',
  imports: [
    RouterLink,
    RouterLinkActive,
    NgStyle
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
  providers: [AuthentificationService]
})
export class MenuComponent  {
  isMenuVisible = true;
  isMember : boolean = false ;

  //Sert à cacher le menu
  toggleMenu() {
    this.isMenuVisible = !this.isMenuVisible;
  }


  constructor(public authService: AuthentificationService){}

  ngOnInit() {
    this.isMember = this.authService.getCurrentUser()?.role === "Membre";
  }


}


