import { Component } from '@angular/core';
import {CreateGroupComponent} from '../create-group/create-group.component';
import {DeleteGroupComponent} from '../delete-group/delete-group.component';
import {EditGroupComponent} from '../edit-group/edit-group.component';
import {ViewGroupComponent} from '../view-group/view-group.component';

@Component({
  selector: 'app-groups',
  imports: [
    CreateGroupComponent,
    DeleteGroupComponent,
    EditGroupComponent,
    ViewGroupComponent,
  ],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.css'
})
export class GroupsComponent {
}
