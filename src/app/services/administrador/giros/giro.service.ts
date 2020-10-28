import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GiroModel } from '../../../models/giro.models';
import { TokenService } from '@core/authentication/token.service';

@Injectable({
  providedIn: 'root'
})
export class GiroService {
  constructor(private http: HttpClient, private _token: TokenService) { } 
  getAll(): Observable<GiroModel[]> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get<GiroModel[]>('http://localhost/sistema-de-roles-/public/giros_apagados/getEncendidos',httpOptions);
  }
}
