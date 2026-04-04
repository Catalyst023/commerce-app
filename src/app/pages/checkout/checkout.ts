import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
import { BackButton } from '../../components/back-button/back-button';

@Component({
  selector: 'app-checkout',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCard,
    MatCardContent,
    MatDivider,
    MatRadioModule,
    CurrencyPipe,
    BackButton,
    MatIcon,
    MatProgressSpinnerModule,
    RouterLink,
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export default class Checkout {
  store = inject(AppStore);
  private router = inject(Router);

  checkoutState = signal<'details' | 'processing' | 'success'>('details');

  checkoutForm = new FormGroup({
    address: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    zipCode: new FormControl('', [Validators.required]),
    paymentMethod: new FormControl('card', [Validators.required]),
  });

  placeOrder(): void {
    if (this.checkoutForm.valid) {
      this.checkoutState.set('processing');

      // Simulate payment processing
      setTimeout(() => {
        this.store.createOrder();
        this.checkoutState.set('success');
      }, 3000);
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}
