import {Component, OnInit} from '@angular/core';
import {Group} from '../_model/group';
import {GroupService} from '../service/group.service';
import {GroupEditModalComponent} from '../group-edit-modal/group-edit-modal.component';
import { Router } from '@angular/router';
import {MatButton} from "@angular/material/button"; //  Importer Router

/*Ceci est la page qui nous permet de sélectionner un groupe à modifier*/
@Component({
  selector: 'app-group-modification',
    imports: [
        MatButton

    ],
  templateUrl: './group-modification.component.html',
  styleUrl: './group-modification.component.css'
})
export class GroupModificationComponent implements OnInit {

  groups: Group[] = [];  //  Liste des groupes

  constructor(private groupService: GroupService, protected router: Router) {}

  ngOnInit() {
    this.groupService.getGroupsForUser().subscribe((data) => {
      this.groups = data;  //  Récupère les groupes dynamiques
    });
  }

  navigateToGroupModification(groupName: string) {
    console.log("Navigation vers:", groupName);
    this.router.navigate(['/group-modification-menu', groupName]);
  }

}
