import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contato } from 'src/app/models/contato';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private Url = 'https://jsonplaceholder.typicode.com/users';
  constructor(private http: HttpClient) {}

  getContato(): Observable<Contato[]> {
    return this.http.get<Contato[]>(this.Url);
  }
}
