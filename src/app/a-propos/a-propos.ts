import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderAccueil } from "../shared/headers/header-accueil/header-accueil";
import { ImpactSectionComponent } from "./impact-section-component/impact-section-component";
import { Member } from "./member/member";
import { Footer } from '../shared/footer/footer';

export type Teammate = {
  name:string,
  photo:string
}

@Component({
  selector: 'app-a-propos',
  imports: [CommonModule, HeaderAccueil, ImpactSectionComponent, Member, Footer],
  templateUrl: './a-propos.html',
  styleUrl: './a-propos.css',
})
export class APropos {
  members:Teammate[] =  [{name:'Karima Haddad',photo:"assets/karima.jpg"},
                        {name:'Mayssa Chikh Ali',photo:"assets/karima.jpg"},
                        {name:'Nour Khelifi',photo:"assets/karima.jpg"}
  ];
}
