import { Component } from '@angular/core';
import {GroupBoxComponent} from '../group-box/group-box.component';
import {Router} from '@angular/router';

/* Ce composant est la boîte qui permet de naviguer vers la page de création de groupe*/
@Component({
  selector: 'app-create-group',
  imports: [
    GroupBoxComponent
  ],
  templateUrl: './create-group.component.html',
  styleUrl: './create-group.component.css'
})
export class CreateGroupComponent {
  constructor(private router: Router) {}

  goToCreateGroup() {
    this.router.navigate(['/group-creation']);
  }

}
