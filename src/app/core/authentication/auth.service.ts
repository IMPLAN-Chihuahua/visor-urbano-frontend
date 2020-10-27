import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { share } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { tap } from 'rxjs/operators';

import { User } from '../../models/user';
import { environment } from '../../../environments/environment.prod';

const TOKEN_KEY = 'jwt';

@Injectable({
  providedIn: 'root',
})
export class AuthService {


  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    const httpOptions = {
        headers: new HttpHeaders({ 
        //  'Access-Control-Allow-Origin':'*',
         // 'Accept': 'application/json',
        })
      };
    return this.http.post<any>(environment.SERVER_ORIGIN + 'identity/signin', {email: email, password: password},httpOptions)
          .pipe(
            tap((token: any) => {
              return token.data
            }),
          );
  }
  registro(datos: User) {
    const httpOptions = {
        headers: new HttpHeaders({ 
        //  'Access-Control-Allow-Origin':'*'
        })
      };
      let data = {
        name: datos.nombre,
        apellido_p: datos.apellidoP,
        apellido_m: datos.apellidoM,
        celular: datos.celular,
        email: datos.email,
        password: datos.password
      }
    return this.http.post(environment.SERVER_ORIGIN + 'identity/agregarUsuario', data,httpOptions)
          .pipe(
            tap(token => {
              return token
            }),
          );
  }


 
}
