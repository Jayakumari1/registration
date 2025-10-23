import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://petstore.swagger.io/?url=https://gist.githubusercontent.com/jbhelm/17d76e8e095b5b4c2c238f77ee16043b/raw/23f24206aadf2e2cdc746555f7ebf4efaeae401e/CodeExerciseApi.yaml#/';

  constructor(private http: HttpClient) { }

  registerUser(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/user`, userData);
  }
}