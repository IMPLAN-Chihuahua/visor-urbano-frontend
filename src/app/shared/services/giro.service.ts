import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GiroModel } from '../../models/giro.models';

@Injectable({
  providedIn: 'root'
})
export class GiroService {
  constructor(private http: HttpClient) { } 
  getAll(): Observable<GiroModel[]> {
    return this.http.get<GiroModel[]>('http://localhost/sistema-de-roles-/public/giros_apagados/getEncendidos');
  }
}
