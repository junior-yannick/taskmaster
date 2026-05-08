import { Component } from '@angular/core';
import {TaskBoxComponent} from "../task-box/task-box.component";
import {Router} from '@angular/router';

@Component({
  selector: 'app-task-check',
    imports: [
        TaskBoxComponent
    ],
  templateUrl: './task-check.component.html',
  styleUrl: './task-check.component.css'
})
export class TaskCheckComponent {
  constructor(private router: Router) {}

  goToTaskFollowUp() {
    this.router.navigate(['/task-check-up']);
  }
}
