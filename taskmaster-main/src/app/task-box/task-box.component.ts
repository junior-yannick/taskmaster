import { Component } from '@angular/core';

@Component({
  selector: 'app-task-box',
  standalone: true,
  imports: [],
  templateUrl: './task-box.component.html',
  styleUrl: './task-box.component.css',
  inputs: ['color', 'icon', 'text']
})
export class TaskBoxComponent {
  color!: string;
  icon!: string;
  text!: string;
}
