import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Group} from '../_model/group';
import {Member} from '../_model/member';
import {GroupService} from '../service/group.service';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatCheckbox} from '@angular/material/checkbox';
import {FormsModule} from '@angular/forms';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';

/*solution  pour la boite modale de modification de groupe*/
@Component({
  selector: 'app-group-edit-modal',
  imports: [
    MatFormField,
    MatCheckbox,
    MatLabel,
    FormsModule,
    MatSelect,
    MatOption,
    MatInput,
    MatButton
  ],
  templateUrl: './group-edit-modal.component.html',
  styleUrl: './group-edit-modal.component.css'
})
export class GroupEditModalComponent implements OnInit {

  @Output() close = new EventEmitter<void>();  //  Permet de fermer la modale
  @Input() id!: number;  //  Récupérer l'ID via withComponentInputBinding
  @Input() group!: Group;  //  Maintenant Angular reconnaît cette propriété comme une entrée



  newName: string = '';  //  Champ modifiable du nom
  membersToAdd: Member[] = [];  //  Liste des nouveaux membres possibles
  membersToRemove: number[] = [];  //  Liste des membres actuels
  allMembers: Member[] = []; // Liste de tous les membres

  constructor(private groupService: GroupService) {}

  ngOnInit() {
    console.log("ID received from route:", this.id);

    // Group actuel et ses membres
    this.groupService.getMembers().subscribe(allMembers => {
      this.allMembers = allMembers;

      // Trouve le groupe par id
      this.groupService.getGroups().subscribe(groups => {
        const foundGroup = groups.find(g => g.id === this.id);
        if (foundGroup) {
          this.group = foundGroup;
          this.newName = this.group.name;
          // Convertie le memberID en objet pour le stockage
          this.membersToRemove = [...this.group.members];
        }
      });
    });
  }

  applyChanges() {
    this.groupService.getGroups().subscribe();  //  Force le rafraîchissement
    this.group.name = this.newName;
    this.group.members = this.group.members.filter(m => !this.membersToRemove.includes(m));
    this.group.members.push(...this.membersToAdd.filter(m => m.selected).map(m => m.id));

    this.groupService.updateGroupName(this.group.name, this.newName);
    this.groupService.addMembersToGroup(this.group.name, this.membersToAdd.filter(m => m.selected));


    alert("Groupe modifié avec succès !");
    this.close.emit();  //  Ferme la modale après modification
  }

  getMemberById(memberId: number): Member | undefined {
    return this.allMembers.find(member => member.id === memberId);
  }



}
