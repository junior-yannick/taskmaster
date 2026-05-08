import {Component, inject, OnInit} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatLabel} from '@angular/material/form-field';
import { MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { MatInputModule} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { TaskService } from '../service/task.service';
import { Task } from '../_model/task';
import {MatOption, MatSelect} from '@angular/material/select';
import {Member} from '../_model/member';
import {GroupService} from '../service/group.service';
import {MatCheckbox, MatCheckboxChange} from '@angular/material/checkbox';
import {AuthentificationService} from '../service/authentification.service';


@Component({
  selector: 'app-task-creation',
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatButton, MatCardModule, MatLabel, FormsModule, MatInputModule, MatIconButton, MatIcon, RouterLink, MatSelect, MatOption, MatCheckbox
  ],
  templateUrl: './task-creation.component.html',
  styleUrl: './task-creation.component.css'
})
export class TaskCreationComponent {

  taskForm!: FormGroup;
  members: Member[] = [];
  selectedMembers: number[] = [];
  groupId!: number;
  selectAll: boolean = false ;


  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private authService: AuthentificationService,
    private route: ActivatedRoute,
    protected router: Router,
    private groupService: GroupService
  ) {}

  ngOnInit(): void {
    // Récupère l'ID du groupe depuis l'URL
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.groupId = +id; // Convertit en number
        this.loadMembers(); // Charge les membres du groupe sélectionné
      }
    });

    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      dueDate: ['', Validators.required],
      status: ['En attente', Validators.required],
      selectAll: [false]
    });
  }



  toggleMember(memberId: number): void {
    if (this.selectedMembers.includes(memberId)) {
      this.selectedMembers = this.selectedMembers.filter(id => id !== memberId);
    } else {
      this.selectedMembers.push(memberId);
    }
  }

  toggleSelectAll(event: MatCheckboxChange) {
    if (event.checked) {
      this.members.forEach(member => {
        member.selected = true;
        this.selectedMembers.push(member.id);
      });
    } else {
      this.members.forEach(member => {
        member.selected = false;
      });
      this.selectedMembers = [];
    }
  }

  submitTask(): void {
    if (this.taskForm.valid && this.selectedMembers.length > 0) {
      const newTask: Task = {
        id: Date.now(),
        ...this.taskForm.value,
        groupId: this.groupId,
        assignedMembers: this.selectedMembers,
        admin: this.authService.getCurrentUser()?.id
      };
      console.log(this.selectedMembers);
      this.taskService.addTask(newTask);
      alert('Tâche ajoutée avec succès !');
      this.router.navigate(['/tasks-list']);
    } else {
      alert('Veuillez remplir tous les champs et sélectionner au moins un membre.');
    }
  }

  loadMembers(): void {
    this.groupService.getGroups().subscribe((groups) => {
      // Trouver le groupe sélectionné par son ID
      const selectedGroup = groups.find(group => group.id === this.groupId);

      // Récupérer les objets Member en utilisant les IDs des membres
      if (selectedGroup) {
        const memberIds = selectedGroup.members;
        this.groupService.getMembers().subscribe(allMembers => {
          // Filtrer les membres dont les IDs sont dans le groupe
          this.members = allMembers.filter(member => memberIds.includes(member.id));
        });
      }
    });
  }

}
