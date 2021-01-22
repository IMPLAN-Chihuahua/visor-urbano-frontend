import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
@Injectable({
  providedIn: 'root'
})
export class CamposTramiteServiceService {

  constructor(private http: HttpClient, private _token: TokenService) { }
  
  public upload(formData,nombre_archivo) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.post<any>(environment.SERVER_ORIGIN + `licencias_giro/folio_tramite/${btoa('1-2/2021')}/${nombre_archivo}`, formData, httpOptions);  
  }
    
  public uploadData(formData) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.post<any>(environment.SERVER_ORIGIN + `licencias_giro/folio_tramite_text/${btoa('1-2/2021')}`, formData, httpOptions);  
  }
    
  getCamposDinamicos(): Observable<any[]> { 
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return  this.http.get<any[]>(environment.SERVER_ORIGIN +`campos/getCampos`,httpOptions);
  }
}