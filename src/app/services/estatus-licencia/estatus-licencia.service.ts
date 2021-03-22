import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment';
import { tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class EstatusLicenciaService {

  constructor(private http: HttpClient) { }
  getData() {

    return this.http.get(environment.SERVER_ORIGIN + `licencias`).pipe(
      tap((respuesta: any) => {
        return respuesta;
      })
    );
  }
}
