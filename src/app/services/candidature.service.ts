//Karima's Work

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class CandidatureService{

    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) {};

    getCandidatureStatus(eventId:string):Observable<any>{
        return this.http.get(`${this.apiUrl}/candisature/status/${eventId}`);
    }
} 

