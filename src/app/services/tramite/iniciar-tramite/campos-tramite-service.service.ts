import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { ActivatedRoute } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class CamposTramiteServiceService {

  constructor(private http: HttpClient, private _token: TokenService,private activatedRoute: ActivatedRoute) { 
   /* this.activatedRoute.queryParams.subscribe(params => {
    //  let date = params['startdate'];
      console.log(params); // Print the parameter to the console. 
  });*/
  }
  public validarIngreso(formData){
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.post<any>(environment.SERVER_ORIGIN + `tramites/ingreso`, formData, httpOptions);  
  }
  public upload(formData,nombre_archivo) {
   return this.http.post<any>(environment.SERVER_ORIGIN + `licencias_giro/folio_tramite/${nombre_archivo}`, formData ,{
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
      observe: 'events',
      reportProgress: true
    });  
  }
   
  public uploadData(formData) {
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
   this.activatedRoute.snapshot.params.folio;
    console.log(folio);
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.post<any>(environment.SERVER_ORIGIN + `licencias_giro/folio_tramite_text`, formData, httpOptions);  
  }
    
  getCamposDinamicos(): Observable<any[]> { 
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return  this.http.get<any[]>(environment.SERVER_ORIGIN +`campos/getCampos/${folio}`,httpOptions);
  }
}