import { Component } from '@angular/core';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';
import {FormsModule} from '@angular/forms';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatCheckbox} from '@angular/material/checkbox';
import {Member} from '../_model/member';
import {GroupService} from '../service/group.service';
import {AuthentificationService} from '../service/authentification.service';
import {MatIcon} from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import {Router} from '@angular/router';

/*Ce composant est la page qui permet de créer un groupe*/
@Component({
  selector: 'app-group-creation',
  imports: [
    MatFormField,
    MatLabel,
    FormsModule,
    MatInput,
    MatButton,
    MatCheckbox,
    MatIcon
  ],
  templateUrl: './group-creation.component.html',
  styleUrl: './group-creation.component.css'
})

export class GroupCreationComponent {
  groupName: string = '';
  members: Member[] = [];  //  Initialisation du tableau
  admin : number | undefined ;
  searchTerm: string = '';
  filteredMembers: Member[] = []; // Membres filtrés selon la recherche

  constructor(private groupService: GroupService, private authService: AuthentificationService, private router: Router) {}

  ngOnInit() {
    this.groupService.getMembers().subscribe((data) => {
      this.members = data;  //  Récupère les membres correctement
      this.filteredMembers = data;
    });
  }

  filterMembers() {
    const search = this.searchTerm.toLowerCase();
    this.filteredMembers = this.members.filter(member =>
      `${member.firstName} ${member.lastName}`.toLowerCase().includes(search)
    );
  }

  // Vérification avant la création du groupe
  createGroup() {
    if (!this.groupName) {
      alert("Veuillez entrer un nom pour le groupe.");
      return;
    }

    const selectedMembers: number[] = this.members.filter(member => member.selected).map(member => member.id);
    if (selectedMembers.length === 0) {
      alert("Veuillez sélectionner au moins un membre.");
      return;
    }

    // @ts-ignore
    this.admin = this.authService.getCurrentUser().id;
    this.groupService.createGroup(this.groupName, selectedMembers, this.admin);
    alert("Groupe créé avec succès !");
    this.router.navigate(['/group-visualisation']);
  }
}


