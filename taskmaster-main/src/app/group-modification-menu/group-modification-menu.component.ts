import {Component, input, OnInit} from '@angular/core';
import {MatCard} from '@angular/material/card';
import {Router, RouterLink} from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';
import {MatButton} from '@angular/material/button';
import {FormsModule} from '@angular/forms';
import {MatDialog} from '@angular/material/dialog';
import {GroupService} from '../service/group.service';
import { ModifyNameDialogComponent } from '../modify-name-dialog/modify-name-dialog.component';
import {AddMembersDialogComponent} from '../add-members-dialog/add-members-dialog.component';
import {RemoveMembersDialogComponent} from '../remove-members-dialog/remove-members-dialog.component';

@Component({
  selector: 'app-group-modification-menu',
  imports: [
    MatCard,
    MatRadioGroup,
    MatRadioButton,
    MatButton,
    FormsModule
  ],
  templateUrl: './group-modification-menu.component.html',
  styleUrl: './group-modification-menu.component.css'
})
export class GroupModificationMenuComponent implements OnInit{
  groupName: string = '';
  selectedOption: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private groupService: GroupService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.groupName = params.get('groupName') || 'Nom inconnu';
    });
  }

  navigateToSelectedOption() {
    if (!this.selectedOption) {
      alert("Veuillez sélectionner une option.");
      return;
    }

    if (this.selectedOption === 'modify-name') {
      this.openModifyNameDialog();
    } else if (this.selectedOption === 'add-members') {
      this.openAddMembersDialog();
    }
    else if (this.selectedOption === 'remove-members') {
      this.openRemoveMembersDialog();
    }
  }

  openModifyNameDialog() {
    const dialogRef = this.dialog.open(ModifyNameDialogComponent, {
      width: '400px',
      data: { groupName: this.groupName }
    });

    dialogRef.afterClosed().subscribe(newName => {
      if (newName) {
        this.groupService.updateGroupName(this.groupName, newName);
        this.groupName = newName;
        alert('Nom modifié avec succès !');
      }
    });
  }

  openAddMembersDialog() {
    this.dialog.open(AddMembersDialogComponent, {
      width: '400px',
      data: { groupName: this.groupName }
    });
  }

  openRemoveMembersDialog() {
    const group = this.groupService.getGroupByName(this.groupName);

    if (!group) {
      alert("Erreur : groupe introuvable.");
      return;
    }

    const dialogRef = this.dialog.open(RemoveMembersDialogComponent, {
      width: '400px',
      data: { groupName: this.groupName, members: group.members }
    });

    dialogRef.afterClosed().subscribe(removedMembers => {
      if (removedMembers) {
        this.groupService.removeMembersFromGroup(this.groupName, removedMembers);
        alert("Membres supprimés avec succès !");
      }
    });
  }
}
