import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MunicipioModel } from '../../../models/municipio.models';
import { GiroApagarModel } from '../../../models/administrador/giro_apagar.models';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class MunicipioService {
  constructor(private http: HttpClient, private _token: TokenService) { } 

  getAll(page: number,query:any): Observable<MunicipioModel[]> {
 
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get<MunicipioModel[]>(environment.SERVER_ORIGIN +`municipios?page=${page}&oder=${JSON.stringify(query.order)}&filter=${query.filter}`,httpOptions);
  }

}



