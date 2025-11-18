import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImpactSectionComponent } from "./impact-section-component/impact-section-component";
import { Member } from "./member/member";
import { Footer } from '../shared/footer/footer';
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";

export type Teammate = {
  name:string,
  photo:string
}

@Component({
  selector: 'app-a-propos',
  imports: [CommonModule, ImpactSectionComponent, Member, Footer, ChatbotButton],
  templateUrl: './a-propos.html',
  styleUrl: './a-propos.css',
})
export class APropos {
  members:Teammate[] =  [{name:'Karima Haddad',photo:"assets/karima.jpg"},
                        {name:'Mayssa Chikh Ali',photo:"assets/KIKI.jpg"},
                        {name:'Nour Khelifi',photo:"assets/nawara.jpg"}
  ];
}
