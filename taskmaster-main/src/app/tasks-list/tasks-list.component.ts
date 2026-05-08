import {Component, OnInit} from '@angular/core';
import {MatList, MatListItem} from '@angular/material/list';
import {MatCardModule} from '@angular/material/card';
import {MatIcon} from '@angular/material/icon';
import {TaskService} from '../service/task.service';
import {Task } from '../_model/task';
import {MatButton, MatIconButton} from '@angular/material/button';
import {Group} from '../_model/group';
import {Member} from '../_model/member';
import {GroupService} from '../service/group.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AuthentificationService} from '../service/authentification.service';

@Component({
  selector: 'app-tasks-list',
  imports: [
    MatIcon,
    MatCardModule,
    MatIconButton,
    MatButton
  ],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css'
})
export class TasksListComponent implements OnInit{
  tasks: Task[] = [];
  groups: Group[] = [];
  members: Member[] = [];
  filteredTasks: Task[] = [];
  searchQuery: string | null = null;


  constructor(private taskService: TaskService, private groupService: GroupService, protected router: Router, protected authService: AuthentificationService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks) => {
      this.tasks = tasks;
      this.route.queryParams.subscribe(params => {
        this.searchQuery = params['search'] || null;

        if (this.searchQuery) {
          this.filteredTasks = this.tasks.filter(task =>
            task.name.toLowerCase().includes(this.searchQuery!.toLowerCase())
          );
        } else {
          this.filteredTasks = this.tasks;
        }
      });
    });
    console.log("filtered task" + this.filteredTasks)
    this.loadGroupsAndMembers();
  }

  loadGroupsAndMembers(): void {
    this.groupService.getGroups().subscribe(groups => {
      this.groups = groups;
    });

    this.groupService.getMembers().subscribe(members => {
      this.members = members;
    });
  }

  getGroupName(groupId: number): string {
    const group = this.groups.find(g => g.id === groupId);
    return group ? group.name : 'Groupe inconnu';
  }

  getMemberNames(memberIds: number[]): string {
    const memberNames = this.members.filter(m => memberIds.includes(m.id)).map(m => `${m.firstName} ${m.lastName}`);
    return memberNames.length > 0 ? memberNames.join(', ') : 'Aucun membre';
  }

  getAdminName(adminId: number): string {
    return this.taskService.getAdminName(adminId);
  }


  goToTaskModification(taskId: number): void {
    this.router.navigate(['/task-modification', taskId]);
  }

  // Méthode pour confirmer la suppression
  confirmDeleteTask(taskId: number): void {
    const confirmation = window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?');
    if (confirmation) {
      this.deleteTask(taskId);  // Appelle la méthode de suppression si l'utilisateur confirme
    }
  }

  // Méthode de suppression de la tâche
  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
    this.filteredTasks = this.tasks.filter(task => task.id !== taskId);
    alert('Tâche supprimée avec succès');
    this.loadTasks();  // Recharge les tâches après suppression
  }

  // Méthode pour charger les tâches depuis le service
  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;  // Assigne les tâches récupérées à la variable 'tasks'
    });
    console.log(this.tasks);
  }

}
