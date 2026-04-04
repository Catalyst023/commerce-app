import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { Router } from '@angular/router';
import { BackButton } from '../../components/back-button/back-button';
import { AuthStore, type LoginReqForm } from '../auth.store';
import { LoginForm } from './login-form/login-form';

@Component({
  selector: 'app-login',
  imports: [BackButton, MatCard, MatCardContent, LoginForm, ReactiveFormsModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export default class Login {
  private router = inject(Router);
  private authStore = inject(AuthStore);

  form = loginForm();

  onSubmit(): void {
    if (this.form.valid) {
      const req = this.form.getRawValue();
      if (this.authStore.login(req)) {
        this.router.navigate(['/products', 'all']);
      }
    } else {
      this.form.markAllAsTouched();
    }
  }
}

export function loginForm(): LoginReqForm {
  return new FormGroup({
    email: new FormControl<string | undefined>(undefined, [Validators.required, Validators.email]),
    password: new FormControl<string | undefined>(undefined, [
      Validators.required,
      Validators.minLength(6),
    ]),
  });
}
