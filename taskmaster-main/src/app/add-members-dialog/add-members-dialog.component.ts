import {Component, Inject, OnInit} from '@angular/core';
import {Member} from '../_model/member';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {GroupService} from '../service/group.service';
import {MatIcon} from '@angular/material/icon';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatButton, MatIconButton} from '@angular/material/button';


/* Ce composant est la boite modale qui s'ouvre quand on veut ajouter des membres à un groupe */
@Component({
  selector: 'app-add-members-dialog',
  imports: [
    MatIcon,
    MatCheckbox,
    MatIconButton,
    MatButton
  ],
  templateUrl: './add-members-dialog.component.html',
  styleUrl: './add-members-dialog.component.css'
})
export class AddMembersDialogComponent implements OnInit{
  availableMembers: Member[] = []; //  Liste des membres disponibles
  selectedMembers: Member[] = [];  //  Liste des membres sélectionnés

  constructor(
    private dialogRef: MatDialogRef<AddMembersDialogComponent>,
    private groupService: GroupService,
    @Inject(MAT_DIALOG_DATA) public data: { groupName: string }
  ) {}

  ngOnInit() {
    // Récupérer tous les membres et filtrer ceux qui ne sont pas déjà dans le groupe
    this.groupService.getMembers().subscribe(allMembers => {
      this.groupService.getGroups().subscribe(groups => {
        const currentGroup = groups.find(g => g.name === this.data.groupName);
        const existingMemberIds = currentGroup?.members.map(m => m) || [];

        // Exclure les membres déjà dans le groupe
        this.availableMembers = allMembers.filter(member => !existingMemberIds.includes(member.id));
      });
    });
  }

  toggleMemberSelection(member: Member) {
    const index = this.selectedMembers.findIndex(m => m.id === member.id);
    if (index === -1) {
      this.selectedMembers.push(member);
    } else {
      this.selectedMembers.splice(index, 1);
    }
  }

  validate() {
    if (this.selectedMembers.length === 0) {
      alert("Veuillez sélectionner au moins un membre !");
      return;
    }

    this.groupService.addMembersToGroup(this.data.groupName, this.selectedMembers);
    alert("Membres ajoutés avec succès !");
    this.dialogRef.close();
  }

  close() {
    this.dialogRef.close();
  }

}
