import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {

  password: string = '';
  confirmPassword: string = '';

  message: string = '';
  isError: boolean = false;

  constructor() {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      this.message = "Les mots de passe ne correspondent pas.";
      this.isError = true;
      return;
    }

    // FRONT ONLY → pas de backend
    console.log("Nouveau mot de passe :", this.password);

    this.isError = false;
    this.message = "Mot de passe réinitialisé avec succès !";
  }


}
