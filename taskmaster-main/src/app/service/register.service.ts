import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, Observable, of} from 'rxjs';
import { Member } from '../_model/member';
import { catchError } from 'rxjs/operators';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private apiURL = 'members.json';
  private usersSubject = new BehaviorSubject<Member[]>([]);

  constructor(private http: HttpClient, public router: Router) { }

  register(userData: any): Observable<any> {
    const newMember: Member = {
      id: Date.now(),
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      telephone: userData.telephone,
      address: userData.address,
      password: userData.password,
      selected: false,
      role: userData.role
    };

    let existingMembers = JSON.parse(sessionStorage.getItem('members') || '[]');
    existingMembers.push(newMember);
    sessionStorage.setItem('members', JSON.stringify(existingMembers));
    localStorage.setItem('members', JSON.stringify(existingMembers))
    sessionStorage.setItem('currentUser', JSON.stringify(newMember)); // Définir le nouvel utilisateur comme l'utilisateur connecté
    localStorage.setItem('members', JSON.stringify(newMember))
    sessionStorage.setItem('isLoggedIn', 'true');  // Confirmer que l'utilisateur est connecté

    this.usersSubject.next([...this.usersSubject.value, newMember]);
    return of(newMember);

  }
}
