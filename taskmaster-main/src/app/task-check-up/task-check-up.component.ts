import {Component, OnInit} from '@angular/core';
import {TaskService} from '../service/task.service';
import { Task } from '../_model/task';
import {Router} from '@angular/router';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-task-check-up',
  imports: [
    MatIcon
  ],
  templateUrl: './task-check-up.component.html',
  styleUrl: './task-check-up.component.css'
})
export class TaskCheckUpComponent implements OnInit{
  tasks: Task[] = [];
  enAttente: Task[] = [];
  terminees: Task[] = [];
  nonEffectuees: Task[] = [];

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.classerParStatut();
    });
  }

  classerParStatut(): void {
    this.enAttente = this.tasks.filter(t => t.status === 'En attente');
    this.terminees = this.tasks.filter(t => t.status === 'Terminée');
    this.nonEffectuees = this.tasks.filter(t => t.status === 'Non effectuée');
  }

  modifier(task: Task): void {
    this.router.navigate(['/task-modification', task.id]);
  }

  supprimer(taskId: number): void {
    const confirmation = confirm('Voulez-vous vraiment supprimer cette tâche ?');
    if (confirmation) {
      this.taskService.deleteTask(taskId);
      this.tasks = this.tasks.filter(task => task.id !== taskId);
      this.classerParStatut();
    }
  }

}
