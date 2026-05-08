import { Component } from '@angular/core';
import {GroupBoxComponent} from '../group-box/group-box.component';
import {Router} from '@angular/router';

@Component({
  selector: 'app-view-group',
  imports: [
    GroupBoxComponent
  ],
  templateUrl: './view-group.component.html',
  styleUrl: './view-group.component.css'
})
export class ViewGroupComponent {
  constructor(private router: Router) {}

  goToViewGroup() {
    this.router.navigate(['/group-visualisation']);
  }

}
