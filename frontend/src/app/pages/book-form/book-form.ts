import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm implements OnInit {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  bookId: number | null = null;
  isSaving = false;
  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    author: ['', [Validators.required, Validators.maxLength(100)]],
    publicationDate: ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const book = this.form.getRawValue();

    this.isSaving = true;
    if (this.bookId) {
      this.bookService.updateBook(this.bookId, book).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.bookService.createBook(book).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.bookId = Number(id);
      this.bookService.getBook(this.bookId).subscribe(book => {
        this.form.patchValue(book);
      });
    }
  }
}
