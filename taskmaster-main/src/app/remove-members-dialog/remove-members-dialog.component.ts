import {Component, Inject, signal} from '@angular/core';
import {Member} from '../_model/member';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {MatIcon} from '@angular/material/icon';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatButton, MatIconButton} from '@angular/material/button';
import {GroupService} from '../service/group.service';

@Component({
  selector: 'app-remove-members-dialog',
  imports: [
    MatIcon,
    MatCheckbox,
    MatIconButton,
    MatButton
  ],
  templateUrl: './remove-members-dialog.component.html',
  styleUrl: './remove-members-dialog.component.css'
})
export class RemoveMembersDialogComponent {
  selectedMembers = signal<Member[]>([]); //  Signal pour gérer les membres sélectionnés
  members : Member[] = [];

  constructor(
    private dialogRef: MatDialogRef<RemoveMembersDialogComponent>,
    private groupService: GroupService,
    @Inject(MAT_DIALOG_DATA) public data: { groupName: string, members: Member[] }
  ) {}

  ngOnInit() {
    // Fetch all members and match the IDs with data.members to get the full Member objects
    this.groupService.getMembers().subscribe(allMembers => {
      // @ts-ignore
      this.members = allMembers.filter(member => this.data.members.includes(member.id));
      console.log('Members to remove:', this.members); // Debug to verify members are fetched correctly
    });
  }

  toggleMemberSelection(member: Member) {
    const isSelected = this.selectedMembers().some(m => m.id === member.id);
    this.selectedMembers.update(members =>
      isSelected ? members.filter(m => m.id !== member.id) : [...members, member]
    );
    console.log('Selected members:', this.selectedMembers());
  }

  close() {
    this.dialogRef.close();
  }

  validate() {
    if (this.selectedMembers().length === 0) {
      alert("Veuillez sélectionner au moins un membre à supprimer.");
      return;
    }
    this.dialogRef.close(this.selectedMembers()); //Retourne la liste des membres à supprimer
  }
}
