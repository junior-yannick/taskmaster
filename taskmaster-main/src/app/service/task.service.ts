import { Injectable } from '@angular/core';
import { Task } from '../_model/task';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {AuthentificationService} from './authentification.service';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksUrl = 'tasks.json'; // Fichier JSON des tâches
  private tasks: Task[] = JSON.parse(sessionStorage.getItem('tasks') || '[]');
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  constructor(private http: HttpClient, private authService: AuthentificationService) {
    this.loadInitialTasks();
  }

  getTasks(): Observable<Task[]> {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      if (currentUser.role === 'Admin') {

        const adminTasks = this.tasks.filter(task => task.admin === currentUser.id);
        return of(adminTasks);
      } else if (currentUser.role === 'Membre') {

        const memberTasks = this.tasks.filter(task => task.assignedMembers.includes(currentUser.id));
        return of(memberTasks);
      }
    }

    return this.tasksSubject.asObservable();
  }

  getAdminName(adminId: number): string {
    let adminName = 'Admin inconnu';

    this.authService.getUsers().subscribe((users) => {
      const admin = users.find(user => user.id === adminId);
      if (admin) {
        adminName = `${admin.firstName} ${admin.lastName}`;
      }
    });

    return adminName;
  }


  private loadInitialTasks() {
    this.http.get<Task[]>(this.tasksUrl).subscribe((data) => {
      let storedTasks = JSON.parse(sessionStorage.getItem('tasks') || '[]');

      const uniqueTasks = [...new Map([...storedTasks, ...data].map(task => [task.id, task])).values()];
      this.tasks = uniqueTasks;
      sessionStorage.setItem('tasks', JSON.stringify(this.tasks));
      this.tasksSubject.next(uniqueTasks);
    });
  }


  addTask(task: Task): void {
    this.tasks.push(task);
    this.tasksSubject.next(this.tasks);
  }

  deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    sessionStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.tasksSubject.next(this.tasks);
  }

  updateTask(updatedTask: Task): void {
    console.log(updatedTask.id)
    this.tasks = this.tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    );

    this.tasksSubject.next(this.tasks);
  }

  getTaskByName(name: string): Task | undefined {
    let existingTasks = JSON.parse(sessionStorage.getItem('tasks') || '[]');
    return existingTasks.find((task: Task) => task.name.toLowerCase() === name.toLowerCase());
  }
}
