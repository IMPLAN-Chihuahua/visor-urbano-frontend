import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment';
@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {

  constructor(private http: HttpClient, private _token: TokenService) { }

  async actualizarImagen(archivo:File,id:number){
    try {
      const url  = environment.SERVER_ORIGIN +`municipios/${id}/image`;
      const formData = new FormData();
      formData.append('image',archivo);
      const httpOptions = {
        headers: new HttpHeaders({
          'Authorization': this._token.get().token,
        }),
      };
       const resp = await fetch(url,{
           method:'POST',
           headers:{
            'Authorization': this._token.get().token,
          },
          body:formData
       });
       console.log(resp)
    } catch (error) {
      console.log(error);
      return false;
    }

  }
}
