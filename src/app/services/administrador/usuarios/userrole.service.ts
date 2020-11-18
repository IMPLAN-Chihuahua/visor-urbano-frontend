import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { tap } from 'rxjs/operators';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class UserroleService {

  constructor(private http: HttpClient,private _token: TokenService) {
  }

  
  getRoles(page: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get(environment.SERVER_ORIGIN + `roles`, httpOptions).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );
  }

 setRole(data){

      const httpOptions = {
          headers: new HttpHeaders({
            'Authorization': this._token.get().token,
          }),
      };
      return this.http.post<Role[]>(environment.SERVER_ORIGIN +`sub_roles`,model,httpOptions);
    }
  
}
