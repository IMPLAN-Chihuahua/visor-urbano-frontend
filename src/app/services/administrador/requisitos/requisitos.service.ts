import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { tap } from 'rxjs/operators';
import { TokenService } from '@core/authentication/token.service';
import { Requisitos } from '../../../models/administrador/requisito.models';
@Injectable({
  providedIn: 'root'
})
export class RequisitosService {

  constructor(private http: HttpClient,
              private _token: TokenService) { }

  getRequisitos(page: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get(environment.SERVER_ORIGIN + `campos?page=${page}`, httpOptions).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );
  }

  getGirosAdmin(){
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get(environment.SERVER_ORIGIN + `municipios/getGirosAdmin`, httpOptions).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );

  }


  storeRequisitos(model:Requisitos) {

    if (model.id) {
        delete model.name;  
        const httpOptions = {
          headers: new HttpHeaders({
            'Authorization': this._token.get().token,
          }),
        };
        return this.http.put<Requisitos[]>(environment.SERVER_ORIGIN +`campos/${model.id}`,model,httpOptions);
    }else{ 
     
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.post<Requisitos[]>(environment.SERVER_ORIGIN +`campos`,model,httpOptions);
  }
   
  }

}
