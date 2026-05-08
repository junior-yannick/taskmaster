import {Component, effect, OnInit} from '@angular/core';
import {AuthentificationService} from '../service/authentification.service';
import {Router} from '@angular/router';
import {MatIcon, MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [
    MatIcon,
    MatIconModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  constructor(private authService : AuthentificationService, private router: Router){}

  ngOnInit() {
    if (!this.authService.checkLoginStatus()) {
      this.router.navigate(['/']);
    }
  }

  // Naviguer vers le composant des groupes
  navigateToGroups(): void {
    this.router.navigate(['/group-visualisation']);
  }

  // Naviguer vers le composant des tâches
  navigateToTasks(): void {
    this.router.navigate(['/tasks-list']);
  }


}
