import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCard, MatCardContent } from '@angular/material/card';
import { Router } from '@angular/router';
import { BackButton } from '../../components/back-button/back-button';
import { AuthStore, type LoginReqForm } from '../auth.store';
import { LoginForm } from './login-form/login-form';

@Component({
  selector: 'app-login',
  imports: [BackButton, MatCard, MatCardContent, LoginForm, ReactiveFormsModule],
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
        this.router.navigate(['/dashboard']);
      }
    } else {
      this.form.markAllAsTouched();
    }
  }
}

export function loginForm(): LoginReqForm {
  return new FormGroup({
    username: new FormControl<string | undefined>(undefined),
    password: new FormControl<string | undefined>(undefined),
  });
}
