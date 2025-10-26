import { Component, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ProductCartItem } from '../../app.store';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-cart-item',
  imports: [MatIconButton, MatIcon, Counter],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
})
export class CartItem {
  item = input.required<ProductCartItem>();
}
