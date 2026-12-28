import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../enviroment/enivroment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private api = environment.apiUrl;
  private http = inject(HttpClient);

 //products
  get<T>(apiURL: string) {
    return this.http.get<T>(`${this.api}/${apiURL}`);
  }

  // GET with params
  getWithParams<T>(apiURL: string, params: HttpParams) {
    return this.http.get<T>(`${this.api}/${apiURL}`, {
      params: params,
    });
  }
  
  post<T>(apiURL: string, body: any) {
    return this.http.post<T>(`${this.api}/${apiURL}`, body);
  }

  delete<T>(apiURL: string) {
    return this.http.delete<T>(`${this.api}/${apiURL}`);
  }

  put<T>(apiURL: string, body: unknown) {
  return this.http.put<T>(`${this.api}/${apiURL}`, body);
}


  
}
