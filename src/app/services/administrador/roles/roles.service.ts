import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment.prod';

import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RolesService {

  constructor(private http: HttpClient, private _token: TokenService) {
    console.log();
  }


  getRoles(page: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    return this.http.get(environment.SERVER_ORIGIN + `sub_roles?page=${page}`, httpOptions).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );
  }
  storeRoles(name: string, descripcion?: string, id: number = 0) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this._token.get().token,
      }),
    };
    if (id) {
      return this.http
        .put(environment.SERVER_ORIGIN + `sub_roles/${id}`, { name,descripcion }, httpOptions)
        .pipe(
          tap((respuesta: any) => {
            return respuesta;
          })
        );
    }
    return this.http
      .post(environment.SERVER_ORIGIN + `sub_roles`, { name,descripcion }, httpOptions)
      .pipe(
        tap((respuesta: any) => {
          return respuesta;
        })
      );
  }
}
