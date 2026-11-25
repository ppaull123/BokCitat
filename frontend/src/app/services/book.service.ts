import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/api/books`;

  getBooks() {
    return this.http.get<Book[]>(this.url);
  }
}
