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
    'x-api-key': 'f089d6c57aad4c61821c00ca3d6f6db4',
  };

  get<T>(apiURL: string) {
    return this.http.get<T>(`${this.api}/${apiURL}`, { headers: this.headers });
  }

  // GET with params
  getWithParams<T>(apiURL: string, params: HttpParams) {
    return this.http.get<T>(`${this.api}/${apiURL}`, {
      headers: this.headers,
      params: params,
    });
  }
  
  post<T>(apiURL: string, body: any) {
    return this.http.post<T>(`${this.api}/${apiURL}`, body, { headers: this.headers });
  }

  delete<T>(apiURL: string) {
    return this.http.delete<T>(`${this.api}/${apiURL}`, { headers: this.headers });
  }
}
