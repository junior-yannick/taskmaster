import { Component } from '@angular/core';
import {TaskBoxComponent} from '../task-box/task-box.component';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-modify-task',
  imports: [
    TaskBoxComponent,
    RouterLink,
  ],
  templateUrl: './modify-task.component.html',
  styleUrl: './modify-task.component.css'
})
export class ModifyTaskComponent {

}
