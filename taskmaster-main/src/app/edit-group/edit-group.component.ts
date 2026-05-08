import { Component } from '@angular/core';
import {GroupBoxComponent} from '../group-box/group-box.component';
import {Router} from '@angular/router';

/*Ce composant est la boite qui permet de naviguer vers la page de modification de groupe*/
@Component({
  selector: 'app-edit-group',
  imports: [
    GroupBoxComponent
  ],
  templateUrl: './edit-group.component.html',
  styleUrl: './edit-group.component.css'
})
export class EditGroupComponent {
  constructor(private router: Router) {}

  goToEditGroup() {
    this.router.navigate(['/group-modification']);
  }
}
