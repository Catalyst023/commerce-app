import { Component, computed, inject, input } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { AppStore } from '../../app.store';
import type { Product } from '../../pages/products-grid/products.mappings';

@Component({
  selector: 'app-add-to-cart-button',
  imports: [MatIcon, MatButton, MatBadge],
  templateUrl: './add-to-cart-button.html',
  styleUrl: './add-to-cart-button.scss',
})
export class AddToCartButton {
  private store = inject(AppStore);

  product = input.required<Product>();

  quantityInCart = computed<number>(() => {
    const cartItem = this.store.cartItems().find((p) => p.product.id === this.product().id);
    return cartItem ? cartItem.quantity : 0;
  });

  addToCart(): void {
    this.store.addToCart(this.product());
  }
}
