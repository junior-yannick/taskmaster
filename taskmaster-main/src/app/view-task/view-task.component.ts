import { Component } from '@angular/core';
import {TaskBoxComponent} from "../task-box/task-box.component";
import {Router} from '@angular/router';

@Component({
  selector: 'app-view-task',
    imports: [
        TaskBoxComponent
    ],
  templateUrl: './view-task.component.html',
  styleUrl: './view-task.component.css'
})
export class ViewTaskComponent {
  constructor(private router: Router) {}

  goToTasks() {
    this.router.navigate(['/tasks-list']);
  }
}
