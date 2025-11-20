import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Mock utilisateur connecté
  private currentUser: UserModel | null = {
    id: 1,
    name: 'Nour',
    role: 'volunteer',  // 'volunteer' | 'organization' | 'admin' | 'public'
    // orgId: 100 // si organisation
  };

  // Récupérer utilisateur courant
  getCurrentUser(): Observable<UserModel | null> {
    return of(this.currentUser);
  }

  // Optionnel : changer l'utilisateur pour test
  setCurrentUser(user: UserModel | null) {
    this.currentUser = user;
  }
}
