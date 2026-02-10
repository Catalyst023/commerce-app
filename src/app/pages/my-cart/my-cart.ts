import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
import { AuthStore } from '../../auth/auth.store';
import { BackButton } from '../../components/back-button/back-button';
import { CartItem } from '../../components/cart-item/cart-item';
import { Empty } from '../../components/empty/empty';

@Component({
  selector: 'app-my-cart',
  imports: [
    CurrencyPipe,
    BackButton,
    Empty,
    MatCard,
    MatCardContent,
    MatIcon,
    MatButton,
    RouterLink,
    CartItem,
    MatDivider,
  ],
  templateUrl: './my-cart.html',
  styleUrl: './my-cart.scss',
})
export default class MyCart {
  store = inject(AppStore);
  authStore = inject(AuthStore);
  private _router = inject(Router);

  checkout(): void {
    if (this.authStore.isAuthenticated()) {
      // Proceed to checkout
      console.log('Navigating to checkout...');
      this._router.navigate(['/checkout']);
    } else {
      // Redirect to login
      console.log('User not logged in. Redirecting to login page...');
      this._router.navigate(['/login'], { queryParams: { returnUrl: '/checkout' } });
    }
  }
}
