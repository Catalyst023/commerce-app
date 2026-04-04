import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { BackButton } from '../../components/back-button/back-button';
import { AuthStore } from '../auth.store';

@Component({
  selector: 'app-sign-up',
  imports: [
    BackButton,
    MatCard,
    MatCardContent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIcon,
    RouterLink,
  ],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export default class SignUp {
  private router = inject(Router);
  private authStore = inject(AuthStore);

  passwordState = signal<'text' | 'password'>('password');

  form = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  onSubmit(): void {
    if (this.form.valid) {
      const { name, email } = this.form.getRawValue();
      if (name && email) {
        if (this.authStore.signup(name, email)) {
          this.router.navigate(['/products', 'all']);
        }
      }
    } else {
      this.form.markAllAsTouched();
    }
  }
}
