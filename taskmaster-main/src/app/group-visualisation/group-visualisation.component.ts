import {Component, OnInit} from '@angular/core';
import {Group} from '../_model/group';
import {GroupService} from '../service/group.service';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {ActivatedRoute, Router} from '@angular/router';
import {Member} from '../_model/member';
import {AuthentificationService} from '../service/authentification.service';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-group-visualisation',
  imports: [
    MatFormField,
    MatSelect,
    MatOption,
    MatLabel,
    MatButton
  ],
  templateUrl: './group-visualisation.component.html',
  styleUrl: './group-visualisation.component.css'
})
export class GroupVisualisationComponent implements OnInit{
  groups: Group[] = [];
  members: Member[] = [];
  expandedGroups: { [groupName: string]: boolean } = {};  //Chaque groupe a son propre état
  filteredGroups: Group[] = [];
  searchQuery: string | null = null;

  constructor(private groupService: GroupService, protected router : Router, public authService: AuthentificationService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.groupService.getGroupsForUser().subscribe((data) => {
      this.groups = data;
      this.route.queryParams.subscribe(params => {
        this.searchQuery = params['search'] || null;

        if (this.searchQuery) {
          this.filteredGroups = this.groups.filter(group =>
            group.name.toLowerCase().includes(this.searchQuery!.toLowerCase())
          );
        } else {
          this.filteredGroups = this.groups;
        }
        console.log("filtered Groups" + this.filteredGroups)

        //  Mets à jour les membres après le filtrage des groupes
        this.groupService.getMembers().subscribe((data) => {
          this.members = data;
        });
      });
    });
  }
  toggleGroupOptions(groupName: string) {
    //Chaque groupe s'ouvre et se ferme indépendamment
    this.expandedGroups[groupName] = !this.expandedGroups[groupName];
  }
  navigateToGroupModification(groupName: string) {
    console.log("Navigation vers:", groupName);
    this.router.navigate(['/group-modification-menu', groupName]);
  }

  deleteGroup(groupName: string) {
    const confirmation = window.confirm(`Voulez-vous vraiment supprimer le groupe "${groupName}" ?`);
    if (confirmation) {
      this.groupService.deleteGroup(groupName);
      this.filteredGroups = this.groups.filter(group => group.name !== groupName);
      alert("Groupe supprimé avec succès !");
    }
  }

  getMembersForGroup(memberIds: number[]): Member[] {
    console.log(this.members);
    console.log(this.members.filter(member => memberIds.includes(member.id)))
    return this.members.filter(member => memberIds.includes(member.id));
  }

  sendEmail(email: string): void {
    window.location.href = `mailto:${email}`;
  }
}
