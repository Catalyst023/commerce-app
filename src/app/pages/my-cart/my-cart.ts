import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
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
  checkout() {
    throw new Error('Method not implemented.');
  }
  store = inject(AppStore);
}
