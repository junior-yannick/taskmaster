import { Component } from '@angular/core';
import {CreateTaskComponent} from '../create-task/create-task.component';
import {DeleteTaskComponent} from '../delete-task/delete-task.component';
import {ModifyTaskComponent} from '../modify-task/modify-task.component';
import {ViewTaskComponent} from '../view-task/view-task.component';


@Component({
  selector: 'app-tasks',
  imports: [
    CreateTaskComponent,
    DeleteTaskComponent,
    ModifyTaskComponent,
    ViewTaskComponent,

  ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {

}
