import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuoteService } from '../../services/quote.service';
import { Quote } from '../../models/quote';

@Component({
  selector: 'app-quote-list',
  imports: [RouterLink],
  templateUrl: './quote-list.html',
  styleUrl: './quote-list.css',
})
export class QuoteList {
  private quoteService = inject(QuoteService);
  quotes = signal<Quote[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.quoteService.getQuotes().subscribe({
      next: data => {
        this.quotes.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Ett fel uppstod vid laddning av citat. Vänligen försök igen senare.');
        this.isLoading.set(false);
      }
    });
  }

  deleteQuote(id: number): void {
    this.quoteService.deleteQuote(id).subscribe(() => {
      const updatedQuotes = this.quotes().filter(quote => quote.id !== id);
      this.quotes.set(updatedQuotes);
    });
  }
}
