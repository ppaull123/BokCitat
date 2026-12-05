import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  errorMessage = signal('');
  isLoading = signal(false);
  isSlow = signal(false);
  private slowTimer?: ReturnType<typeof setTimeout>;

  private stopLoading(): void {
    clearTimeout(this.slowTimer);
    this.isLoading.set(false);
    this.isSlow.set(false);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();

    this.errorMessage.set('');
    this.isLoading.set(true);
    this.slowTimer = setTimeout(() => this.isSlow.set(true), 4000);

    this.authService.login(username, password).subscribe({
      next: () => {
        this.stopLoading();
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.stopLoading();
        if (err.status === 401) {
          this.errorMessage.set('Ogiltigt användarnamn eller lösenord. Vänligen försök igen.');
        } else {
          this.errorMessage.set('Kunde inte nå servern. Vänligen försök igen om en stund.');
        }
      }
    });
  }
}
