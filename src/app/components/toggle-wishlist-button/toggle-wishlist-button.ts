import { NgClass } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { AppStore } from '../../app.store';
import { Product } from '../../pages/products-grid/products.mappings';

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIcon, MatIconButton, NgClass],
  templateUrl: './toggle-wishlist-button.html',
  styleUrl: './toggle-wishlist-button.scss',
})
export class ToggleWishlistButton {
  store = inject(AppStore);

  product = input.required<Product>();

  isInWishlist = computed<boolean>(() => {
    return this.store.wishlistItems().some((p) => p.id === this.product().id);
  });

  toggleWishlist(): void {
    if (this.isInWishlist()) this.store.removeFromWishlist(this.product()?.id);
    else this.store.addToWishlist(this.product());
  }
}
