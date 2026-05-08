import {Component, OnInit} from '@angular/core';
import {Group} from '../_model/group';
import {GroupService} from '../service/group.service';
import {Router} from '@angular/router';
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-group-suppression',
    imports: [
        MatButton
    ],
  templateUrl: './group-suppression.component.html',
  styleUrl: './group-suppression.component.css'
})
export class GroupSuppressionComponent implements OnInit{

  groups: Group[] = [];  // Liste des groupes

  constructor(private groupService: GroupService, protected router: Router) {}

  ngOnInit() {
    this.groupService.getGroupsForUser().subscribe((data) => {
      this.groups = data;  // Récupère les groupes dynamiques
    });
  }

  //Méthode pour confirmer la suppression
  confirmAndDeleteGroup(groupName: string) {
    const confirmation = confirm(`Voulez-vous vraiment supprimer le groupe "${groupName}" ?`);
    if (confirmation) {
      this.groupService.deleteGroup(groupName);
      this.groups = this.groups.filter(group => group.name !== groupName);
      alert("Groupe supprimé avec succès !");
    }
  }
}
