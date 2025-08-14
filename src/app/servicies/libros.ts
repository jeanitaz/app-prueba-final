import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Libros {
  constructor(private http: HttpClient) { }

  private API_LIBROS="https://app-fire-bf9d6-default-rtdb.firebaseio.com"

  guardarLibro(libros:any):Observable<any> {
    return this.http.post(`${this.API_LIBROS}/libro.json`, libros);
  }

  getLibro():Observable<any>{
      return this.http.get(`${this.API_LIBROS}/libro.json`);
  }

}
