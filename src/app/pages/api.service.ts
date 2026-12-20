import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../enviroment/enivroment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private api = environment.apiUrl;
  private http = inject(HttpClient);
  private headers = {
    'x-api-key': 'ae1090c3e0c847f7af132cf7e55de573',
  };

  get<T>(endpoint: string) {
    return this.http.get<T>(`${this.api}/${endpoint}`, { headers: this.headers });
  }

  // GET with params
  getWithParams<T>(endpoint: string, params: HttpParams) {
    return this.http.get<T>(`${this.api}/${endpoint}`, {
      headers: this.headers,
      params: params,
    });
  }
  
  post<T>(endpoint: string, body: any) {
    return this.http.post<T>(`${this.api}/${endpoint}`, body, { headers: this.headers });
  }

  delete<T>(endpoint: string) {
    return this.http.delete<T>(`${this.api}/${endpoint}`, { headers: this.headers });
  }
}
