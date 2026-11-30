import { Component, inject, OnInit, signal } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-list',
  imports: [RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  private bookService = inject(BookService);
  books = signal<Book[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.bookService.getBooks().subscribe({
      next: data => {
        this.books.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage = signal('Ett fel uppstod vid laddning av böcker. Vänligen försök igen senare.');
        this.isLoading.set(false);
      }
    });
  }

  deleteBook(id: number): void {
    this.bookService.deleteBook(id).subscribe(() => {
      const updatedBooks = this.books().filter(book => book.id !== id);
      this.books.set(updatedBooks);
    });
  }

}
