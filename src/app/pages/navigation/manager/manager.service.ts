import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  constructor(private httpClient: HttpClient) {}

  getAll(key) {
    return this.httpClient.get(`${environment.SERVER_ORIGIN}/blog/user/${key}`);
}


}
