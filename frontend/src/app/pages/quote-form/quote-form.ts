import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { QuoteService } from '../../services/quote.service';

@Component({
  selector: 'app-quote-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './quote-form.html',
  styleUrl: './quote-form.css',
})
export class QuoteForm implements OnInit {
  private fb = inject(FormBuilder);
  private quoteService = inject(QuoteService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  quoteId: number | null = null;
  isSaving = false;
  form = this.fb.nonNullable.group({
    text: ['', [Validators.required, Validators.maxLength(500)]],
    author: ['', [Validators.required, Validators.maxLength(100)]]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const quote = this.form.getRawValue();

    this.isSaving = true;
    if (this.quoteId) {
      this.quoteService.updateQuote(this.quoteId, quote).subscribe(() => {
        this.router.navigate(['/quotes']);
      });
    } else {
      this.quoteService.createQuote(quote).subscribe(() => {
        this.router.navigate(['/quotes']);
      });
    }
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.quoteId = Number(id);
      this.quoteService.getQuote(this.quoteId).subscribe(quote => {
        this.form.patchValue(quote);
      });
    }
  }
}
