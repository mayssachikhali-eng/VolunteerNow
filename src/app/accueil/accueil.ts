import { Component } from '@angular/core';
import { HeaderAccueil } from '../shared/headers/header-accueil/header-accueil';
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";

@Component({
  selector: 'app-accueil',
  imports: [HeaderAccueil, Footer, ChatbotButton],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.css'],
})
export class Accueil {

}
