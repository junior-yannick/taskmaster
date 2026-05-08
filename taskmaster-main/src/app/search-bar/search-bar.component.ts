import { Component } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {Router} from '@angular/router';
import {GroupService} from '../service/group.service';
import {TaskService} from '../service/task.service';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatIcon, MatIconButton],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  searchTerm: string = '';

  constructor(
    private router: Router,
    private groupService: GroupService,
    private taskService: TaskService
  ) {}

  //normaliser un caractere entré dans la barre de rechercher
  normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD') // décompose les caractères accentués
      .replace(/[\u0300-\u036f]/g, '') // enlève les accents
      .trim(); // supprime les espaces au début et à la fin
  }

  search() {
    if (!this.searchTerm.trim()) {
      alert("Veuillez entrer un mot-clé.");
      return;
    }

    const normalizedInput = this.normalize(this.searchTerm);

    //Recherche du groupe
    const allGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');
    const matchedGroup = allGroups.find((group: any) =>
      this.normalize(group.name) === normalizedInput
    );

    if (matchedGroup) {
      this.router.navigate(['/group-visualisation'], {
        queryParams: { search: matchedGroup.name, type: 'group' }
      });
      return;
    }

    //Recherche de la tâche
    const allTasks = JSON.parse(sessionStorage.getItem('tasks') || '[]');
    const matchedTask = allTasks.find((task: any) =>
      this.normalize(task.name) === normalizedInput
    );

    if (matchedTask) {
      this.router.navigate(['/tasks-list'], {
        queryParams: { search: matchedTask.name, type: 'task' }
      });
      return;
    }

    alert("Aucun résultat trouvé.");
  }
}
