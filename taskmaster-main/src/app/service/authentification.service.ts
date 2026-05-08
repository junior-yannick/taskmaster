import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import {Observable, BehaviorSubject, of, throwError} from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Member } from '../_model/member';
import {Task} from '../_model/task';

@Injectable({
  providedIn: 'root',
})
export class AuthentificationService {
  private usersUrl = 'members.json';
  private users: Member[] = JSON.parse(sessionStorage.getItem('members') || '[]');
  private loginStatus = new BehaviorSubject<boolean>(this.checkLoginStatus());
  private usersSubject = new BehaviorSubject<Member[]>([]);

  constructor(private router: Router, private http: HttpClient) {
    this.loadInitialUsers();
  }

  // Pour obtenir les utilisateurs.
  getUsers(): Observable<Member[]> {
    return this.usersSubject.asObservable();
  }

  // Pour obtenir l'utilisateur connecté
  getCurrentUser(): Member | null {
    const user = sessionStorage.getItem('currentUser');  // Utilise sessionStorage pour récupérer l'utilisateur
    console.log('User from sessionStorage:', user);
    return user ? JSON.parse(user) : null;
  }

  // Méthode qui va charger les utilisateurs.
  private loadInitialUsers(){
    this.http.get<Member[]>(this.usersUrl).subscribe((data) => {
      let storedUsers = JSON.parse(sessionStorage.getItem('members') || '[]');
      const allUsers = [...data, ...storedUsers];
      this.users = allUsers;
      this.usersSubject.next(allUsers);
    });
    this.http.get<Task[]>(this.usersUrl).subscribe((data) => {
      let storedUsers = JSON.parse(sessionStorage.getItem('members') || '[]');

      const uniqueUsers = [...new Map([...storedUsers, ...data].map(user => [user.id, user])).values()];
      this.users = uniqueUsers;
      sessionStorage.setItem('users', JSON.stringify(this.users));
      this.usersSubject.next(uniqueUsers);
    });
  }

  // Va permettre le login.
  login(email: string, password: string): void {
    let storedUsers: Member[] = JSON.parse(sessionStorage.getItem('members') || '[]');

    this.getUsers().subscribe((users: Member[]) => {
      const allUsers = [...users, ...storedUsers];  // Fusionne les utilisateurs API et session
      const user = allUsers.find((u) => u.email === email && u.password === password);

      if (user) {
        sessionStorage.setItem('isLoggedIn', 'true');  // Utilisation uniquement de sessionStorage
        sessionStorage.setItem('currentUser', JSON.stringify(user));  // Sauvegarde utilisateur connecté
        this.loginStatus.next(true);
        this.router.navigate(['/home']);  // Navigue vers la page d'accueil
      } else {
        alert('Email ou mot de passe incorrect.');
      }
    });
  }

  logout(): void {
    sessionStorage.removeItem('isLoggedIn'); // Retire les données de session
    sessionStorage.removeItem('currentUser');  // Retire les informations de l'utilisateur
    this.loginStatus.next(false);
    this.router.navigate(['/']);  // Redirige vers la page d'accueil ou de connexion
  }

  checkLoginStatus(): boolean {
    return sessionStorage.getItem('isLoggedIn') === 'true';  // Vérifie uniquement sessionStorage
  }

  updateUser(updatedUser: Member): Observable<Member> {

    // Mettre à jour la liste des utilisateurs en remplaçant l'ancien utilisateur par l'utilisateur mis à jour
    this.users = this.users.filter(user => user.id !== updatedUser.id); // Supprime l'ancien utilisateur
    this.users.push(updatedUser);

    // Mettre à jour sessionStorage avec la nouvelle liste des utilisateurs
    sessionStorage.setItem('members', JSON.stringify(this.users));
    localStorage.setItem('members', JSON.stringify(this.users))

    // Mettre à jour le currentUser dans sessionStorage si l'utilisateur mis à jour est l'utilisateur connecté
    if (this.getCurrentUser()?.id === updatedUser.id) {
      sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    }
    console.log('Utilisateur mis à jour:', updatedUser);
    console.log(updatedUser.id)
    console.log(this.getCurrentUser())

    // Notifier les abonnés avec la nouvelle liste des utilisateurs
    this.usersSubject.next(this.users);

    // Retourner l'utilisateur mis à jour encapsulé dans un Observable
    return of(updatedUser);
  }

  findUserByEmail(email: string): Observable<Member | undefined> {
    return new Observable((observer) => {
      const user = this.users.find((u) => u.email === email);
      observer.next(user);
      observer.complete();
    });
  }
}
