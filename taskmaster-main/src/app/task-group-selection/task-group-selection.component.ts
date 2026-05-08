import { Component } from '@angular/core';
import {TaskBoxComponent} from '../task-box/task-box.component';
import {Router} from '@angular/router';
import {GroupService} from '../service/group.service';
import {GroupEditModalComponent} from '../group-edit-modal/group-edit-modal.component';
import {Group} from '../_model/group';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-task-group-selection',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatRadioGroup,
    MatRadioButton,
    FormsModule,
    MatCardModule


  ],
  templateUrl: './task-group-selection.component.html',
  styleUrl: './task-group-selection.component.css'
})
export class TaskGroupSelectionComponent {
  groups: Group[] = [];  //  Liste des groupes

  selectedGroup: number | null = null;

  constructor(private groupService: GroupService, private router: Router) {}

  ngOnInit() {
    this.groupService.getGroupsForUser().subscribe((data) => {
      this.groups = data;  //  Récupère les groupes dynamiques

    });
  }
  continue(): void {
    if (this.selectedGroup !== null) {
      this.router.navigate(['/task-creation', this.selectedGroup]);
    } else {
      alert('Veuillez sélectionner un groupe.');
    }
  }
}
