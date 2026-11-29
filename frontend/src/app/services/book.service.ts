import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Book } from '../models/book';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/api/books`;

  getBooks() {
    return this.http.get<Book[]>(this.url);
  }

  createBook(book: Omit<Book, "id">): Observable<Book> {
    return this.http.post<Book>(this.url, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.url}/${id}`);
  }

  updateBook(id: number, book: Omit<Book, "id">): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, book);
  }
}
