import { Component } from '@angular/core';
import {TaskBoxComponent} from '../task-box/task-box.component';
import{RouterLink} from '@angular/router';

/* Ce composant est la boîte qui permet de naviguer vers la page de suppression de tache*/
@Component({
  selector: 'app-delete-task',
    imports: [
        TaskBoxComponent,
      RouterLink,
    ],
  templateUrl: './delete-task.component.html',
  styleUrl: './delete-task.component.css'
})
export class DeleteTaskComponent {

}
