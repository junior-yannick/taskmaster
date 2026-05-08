import { Injectable } from '@angular/core';
import {Member} from '../_model/member';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {Group} from '../_model/group';
import { Task } from  '../_model/task'
import { TaskService } from './task.service';
import {AuthentificationService} from './authentification.service';


@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private membersUrl = 'members.json';  // Fichier JSON des membres
  private groupsUrl = 'group.json';    // Fichier JSON des groupes
  private groups: Group[] = JSON.parse(sessionStorage.getItem('groups') || '[]');
  private groupsSubject = new BehaviorSubject<Group[]>([]); //  Observable pour les mises à jour

  constructor(private http: HttpClient, private authService: AuthentificationService, private taskService: TaskService) {
    this.loadInitialGroups(); //  Charge les groupes dès le départ
  }

  getMembers(): Observable<Member[]> {
    return this.authService.getUsers();
  }

  getGroups(): Observable<Group[]> {
    return this.groupsSubject.asObservable();  //  Retourne la liste observable
  }

  getGroupsForUser() : Observable<Group[]>{
    let existingGroups: Group[] = JSON.parse(sessionStorage.getItem('groups') || '[]');
    const currentUser = this.authService.getCurrentUser();
    console.log(currentUser)
    if (currentUser) {
      console.log(existingGroups)
      if(currentUser.role === 'Membre'){
        const userGroups = existingGroups.filter(group => group.members.includes(currentUser.id));
        console.log(userGroups)
        return of(userGroups);
      } else if(currentUser.role === 'Admin'){
        const userGroups = existingGroups.filter(group => group.admin === currentUser.id);
        console.log(userGroups)
        return of(userGroups);
      }

    }

    return this.groupsSubject.asObservable();
  }

  // Méthode pour le chargement initial des groupes.
  private loadInitialGroups() {
    let storedGroups = JSON.parse(localStorage.getItem('groups') || '[]');
    if (storedGroups.length > 0) {
      this.groupsSubject.next(storedGroups);
      sessionStorage.setItem('groups', JSON.stringify(storedGroups)); //Mets à jour sessionStorage
    } else {
      this.http.get<Group[]>(this.groupsUrl).subscribe((data) => {
        this.groupsSubject.next(data);

        sessionStorage.setItem('groups', JSON.stringify(data));
      });
    }
  }

  // Méthode pour effectuer la création de groupe.
  createGroup(name: string, selectedMembers: number[], admin: number): void {
    const newGroup: Group = { id: Date.now(), name, date_creation: new Date().toDateString(), members: selectedMembers, admin };

    console.log("Nouveau groupe créé :", newGroup);

    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');
    existingGroups.push(newGroup);

    sessionStorage.setItem('groups', JSON.stringify(existingGroups));

    this.groupsSubject.next([...this.groupsSubject.value, newGroup]);  //  Ajoute et met à jour la liste observable
  }

  getGroupById(groupId: number): Observable<Group> {
    const group = this.groups.find(g => g.id === groupId);
    return of(group!);
  }

  getGroupByName(groupName: string): Group | undefined {
    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');
    return existingGroups.find((group: Group) => group.name === groupName);
  }

  updateGroupName(oldName: string, newName: string) {
    //  Vérifie d'abord si des groupes existent déjà en sessionStorage
    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');

    // Met à jour le nom du groupe
    existingGroups = existingGroups.map((group: Group) =>
      group.name === oldName ? { ...group, name: newName } : group
    );

    //  Sauvegarde dans sessionStorage
    sessionStorage.setItem('groups', JSON.stringify(existingGroups));


    //  Mets à jour l'Observable pour rafraîchir les composants
    this.groupsSubject.next(existingGroups);

    console.log(" Nom mis à jour :", existingGroups); // Debug
  }

  addMembersToGroup(groupName: string, newMembers: Member[]) {
    // Récupérer les groupes existants depuis sessionStorage
    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');

    // Ajouter uniquement les IDs des nouveaux membres
    const newMemberIds = newMembers.map(member => member.id);

    // Mettre à jour le groupe en ajoutant les nouveaux membres (en utilisant les IDs)
    existingGroups = existingGroups.map((group: Group) =>
      group.name === groupName ? {
        ...group,
        members: [...new Set([...group.members, ...newMemberIds])] // Utilise Set pour éviter les doublons
      } : group
    );

    // Sauvegarder la liste mise à jour dans sessionStorage
    sessionStorage.setItem('groups', JSON.stringify(existingGroups));


    // Mettre à jour l'observable pour que les autres composants soient informés
    this.groupsSubject.next(existingGroups);

    console.log("Membres ajoutés au groupe :", newMemberIds);
  }

  removeMembersFromGroup(groupName: string, removedMembers: Member[]) {
    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');
    // Mettre à jour le groupe en supprimant les membres sélectionnés
    existingGroups = existingGroups.map((group: Group) =>
      group.name === groupName
        ? { ...group, members: group.members.filter(m => !removedMembers.some(rm => rm.id === m)) }
        : group
    );
    //  Sauvegarde dans sessionStorage
    sessionStorage.setItem('groups', JSON.stringify(existingGroups));

    //  Mets à jour l'Observable pour rafraîchir les composants
    this.groupsSubject.next(existingGroups);

    console.log("Membres supprimés :", removedMembers);
  }


  deleteGroup(groupName: string) {
    let existingGroups = JSON.parse(sessionStorage.getItem('groups') || '[]');

    // Trouver l'ID du groupe en fonction du nom
    const group = existingGroups.find((group: Group) => group.name === groupName);

    if (group) {
      const groupId = group.id;

      // Appeler deleteTasksForGroup pour supprimer toutes les tâches associées au groupe
      this.deleteTasksForGroup(groupName);

      // Supprimer le groupe de la liste
      existingGroups = existingGroups.filter((group: Group) => group.id !== groupId);

      // Mettre à jour sessionStorage
      sessionStorage.setItem('groups', JSON.stringify(existingGroups));

      // Mettre à jour l'observable
      this.groupsSubject.next(existingGroups);
      console.log(`Groupe "${groupName}" supprimé avec succès.`);
    } else {
      console.error(`Le groupe "${groupName}" n'a pas été trouvé.`);
    }
  }

  // Méthode pour supprimer les tâches associées à un groupe
  private deleteTasksForGroup(groupName: string) {
    // Récupérer les groupes depuis sessionStorage
    let existingGroups: Group[] = JSON.parse(sessionStorage.getItem('groups') || '[]');

    // Trouver l'ID du groupe basé sur son nom
    const group = existingGroups.find(g => g.name === groupName);

    if (group) {
      const groupId = group.id; // Récupérer l'ID du groupe

      // Appel du service TaskService pour récupérer les tâches associées
      this.taskService.getTasks().subscribe(tasks => {
        const tasksToDelete = tasks.filter(task => task.groupId === groupId);  // Filtrer les tâches avec l'ID du groupe

        // Supprimer ces tâches
        tasksToDelete.forEach(task => {
          this.taskService.deleteTask(task.id);  // Appeler deleteTask pour chaque tâche
        });
      });
    } else {
      console.error(`Le groupe avec le nom "${groupName}" n'a pas été trouvé.`);
    }
  }


}


