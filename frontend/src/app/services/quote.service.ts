import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Quote } from '../models/quote';

@Injectable({
  providedIn: 'root',
})
export class QuoteService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/api/quotes`;

  getQuotes() {
    return this.http.get<Quote[]>(this.url);
  }

  getQuote(id: number): Observable<Quote> {
    return this.http.get<Quote>(`${this.url}/${id}`);
  }

  createQuote(quote: Omit<Quote, "id" | "userId">): Observable<Quote> {
    return this.http.post<Quote>(this.url, quote);
  }

  updateQuote(id: number, quote: Omit<Quote, "id" | "userId">): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, quote);
  }

  deleteQuote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
