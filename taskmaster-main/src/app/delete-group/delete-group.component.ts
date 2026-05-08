import { Component } from '@angular/core';
import {GroupBoxComponent} from '../group-box/group-box.component';
import {Router} from '@angular/router';

/* Ce composant est la boîte qui permet de naviguer vers la page de suppression de groupe*/
@Component({
  selector: 'app-delete-group',
  imports: [
    GroupBoxComponent
  ],
  templateUrl: './delete-group.component.html',
  styleUrl: './delete-group.component.css'
})
export class DeleteGroupComponent {
  constructor(private router: Router) {}

  goToGroupSuppression() {
    this.router.navigate(['/group-suppression']);
  }

}
