import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../service/task.service';
import { Task } from '../_model/task';
import { GroupService } from '../service/group.service';
import { Group } from '../_model/group';
import { Member } from '../_model/member';
import {MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatFormField} from '@angular/material/form-field';
import {MatListOption, MatSelectionList} from '@angular/material/list';
import {MatButton} from '@angular/material/button';
import {AuthentificationService} from '../service/authentification.service';

@Component({
  selector: 'app-task-modification',
  templateUrl: './task-modification.component.html',
  imports: [
    ReactiveFormsModule,
    MatLabel,
    MatSelect,
    MatOption,
    MatCardModule,
    MatInputModule,
    MatFormField,
    MatListOption,
    MatSelectionList,
    MatButton
  ],
  styleUrls: ['./task-modification.component.css']
})
export class TaskModificationComponent implements OnInit {
  taskForm!: FormGroup;
  taskId!: number;
  task: Task | null = null;
  group!: Group | null;
  members: Member[] = [];
  public isMember: boolean = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private taskService: TaskService,
    private groupService: GroupService,
    private authService: AuthentificationService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.isMember = this.authService.getCurrentUser()?.role === 'Membre';
      const id = params.get('id');
      if (id) {
        this.taskId = +id;
        console.log(this.taskId);
        this.loadTaskData();
        console.log(this.group?.name)
      }
    });
  }

  loadTaskData(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.task = tasks.find(task => task.id === this.taskId) || null;
      console.log(this.task)
      if (this.task) {
        this.groupService.getGroupById(this.task.groupId).subscribe(group => {
          this.group = group;
          // @ts-ignore

          this.getMembersByIds(this.task?.assignedMembers || []);
          this.initForm();
        });
      } else {
        alert('Tâche non trouvée!');
      }
    });
  }

// Méthode pour obtenir les membres assignés en utilisant leurs IDs
  getMembersByIds(assignedMemberIds: number[]): void {
    this.authService.getUsers().subscribe(users => {
      this.members = users.filter(user => assignedMemberIds.includes(user.id));
      console.log(this.members);
    }, error => {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
    });
  }

  initForm(): void {
    if (this.task) {
      console.log(this.isMember);
      console.log(this.task.description)
      // Activer temporairement assignedMembers pour un membre afin de charger ses données
      const assignedMembers = this.isMember ? this.task.assignedMembers : [];
      this.taskForm = this.fb.group({
        name: [{ value: this.task.name, disabled: this.isMember }, Validators.required],
        description: [this.task.description, Validators.required],
        dueDate: [{ value: this.task.dueDate, disabled: this.isMember }, Validators.required],
        status: [this.task.status, Validators.required],
        assignedMembers: [{ value: this.task.assignedMembers, disabled: this.isMember }]
      });
    } else {
      console.error('La tâche est manquante.');
    }
  }

  submitTask(): void {

    if (this.task && this.taskForm.valid) {
      const updatedAssignedMembers: number[] = this.taskForm.value.assignedMembers;

      // Vérifier si c'est un membre ou un administrateur
      if (this.isMember) {
        // Si c'est un membre, on conserve les membres assignés tels quels (ils ne peuvent pas être modifiés)
        this.task.assignedMembers = this.task.assignedMembers || [];
      } else {
        // Si c'est un admin, on met à jour les membres assignés
        const uniqueAssignedMembers: number[] = [...new Set(updatedAssignedMembers)];
        this.task.assignedMembers = uniqueAssignedMembers;
      }

      const updatedTask: Task = {
        ...this.task,
        description: this.updateDescription(this.task.description, this.taskForm.value.description),
        status: this.taskForm.value.status,
        assignedMembers: this.task.assignedMembers
      };

      console.log("Assigned Members, " + this.task.assignedMembers);
      this.taskService.updateTask(updatedTask);
      alert('Tâche modifiée avec succès !');
      this.router.navigate(['/tasks-list']);
    }
  }

  updateDescription(previousDescription: string, newDescription: string): string {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      const currentDate = new Date().toLocaleDateString();
      return `${previousDescription} \n\n--- Mise à jour ---\n\n${newDescription} \n\nMise à jour par: ${currentUser.firstName} ${currentUser.lastName} le ${currentDate}`;
    }
    return newDescription;
  }

  getGroupName(groupId: number): string {
    if (!this.group) {
      return 'Groupe inconnu';
    }
    return this.group.name;
  }

}
