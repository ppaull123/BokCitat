import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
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

    const { username, password, confirmPassword } = this.form.getRawValue();

    if (password !== confirmPassword) {
      this.errorMessage.set('Lösenorden matchar inte. Vänligen försök igen.');
      return;
    }

    this.errorMessage.set('');
    this.isLoading.set(true);
    this.slowTimer = setTimeout(() => this.isSlow.set(true), 4000);


    this.authService.register(username, password).subscribe({
      next: () => {
        this.stopLoading();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.stopLoading();
        if (err.status === 409) {
          this.errorMessage.set('Användarnamnet är redan taget. Vänligen välj ett annat.');
        } else {
          this.errorMessage.set('Kunde inte nå servern. Vänligen försök igen om en stund.');
        }
      }
    });
  }
}
