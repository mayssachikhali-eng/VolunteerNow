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
  name: 'Association Test',
  role: 'organization',
  orgId: 10  // doit correspondre à un organizationId dans EventService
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
