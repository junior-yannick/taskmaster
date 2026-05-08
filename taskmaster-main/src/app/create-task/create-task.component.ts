import { Component } from '@angular/core';
import {TaskBoxComponent} from '../task-box/task-box.component';
import {Router} from '@angular/router';

/*Ce composant est la boîte qui permet de naviguer vers la page de creation de tache */
@Component({
  selector: 'app-create-task',
    imports: [
        TaskBoxComponent
    ],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css'
})
export class CreateTaskComponent {
  constructor(private router: Router) {}

  goToCreateTask() {
    this.router.navigate(['/task-group-selection']);
  }
}
