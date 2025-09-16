import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from './books.model';


@Injectable({
  providedIn: 'root'
})
export class BooksService {
  apiUrl = "http://localhost:4200/cadastrar";
  
  constructor(private http: HttpClient) { }

  getAllBooks(): Observable<Book[]>{
    return this.http.get<Book[]>(this.apiUrl);
  }

  save(product: Book): Observable<Book>{
    return this.http.post<Book>(this.apiUrl, product);
  }
}
