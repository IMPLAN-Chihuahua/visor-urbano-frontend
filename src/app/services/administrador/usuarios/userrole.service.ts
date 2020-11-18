import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { tap } from 'rxjs/operators';
import { environment } from '@env/environment';
import { UserRole } from '../../../models/administrador/userrole';
@Injectable({
  providedIn: 'root'
})
export class UserroleService {

  constructor(private http: HttpClient,private _token: TokenService) {
  }

  data ={};
  
  getRoles(page: number,id_usuario) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get(environment.SERVER_ORIGIN + `roles/${id_usuario}/role_user`, httpOptions).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );
  }


    
 delRole(id){         
       const httpOptions = {
           headers: new HttpHeaders({
             'Authorization': this._token.get().token,
           }),
       };
       return this.http.delete<UserRole[]>(environment.SERVER_ORIGIN +`control_roles/quitar/${id}`,httpOptions);
 }

 setRole(role_id,id){         
 this.data = {
    role_id:role_id
  };
      const httpOptions = {
          headers: new HttpHeaders({
            'Authorization': this._token.get().token,
          }),
      };
      return this.http.post<UserRole[]>(environment.SERVER_ORIGIN +`control_roles/asignar/${id}`,this.data,httpOptions);
    }
  
}
