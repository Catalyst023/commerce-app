import { Component, inject } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { AppStore } from '../../app.store';
import { AddToCartButton } from '../../components/add-to-cart-button/add-to-cart-button';
import { BackButton } from '../../components/back-button/back-button';
import { Empty } from '../../components/empty/empty';
import { ProductCard } from '../../components/product-card/product-card';
import { Rating } from '../../components/rating/rating';
import type { Product } from '../products-grid/products.mappings';

@Component({
  selector: 'app-my-wishlist',
  imports: [
    BackButton,
    ProductCard,
    AddToCartButton,
    Rating,
    MatIcon,
    MatIconButton,
    MatButton,
    Empty,
  ],
  templateUrl: './my-wishlist.html',
  styleUrl: './my-wishlist.scss',
})
export default class MyWishlist {
  store = inject(AppStore);

  addToCart(product: Product): void {
    this.store.addToCart(product);
  }

  removeFromWishlist(productId: string): void {
    this.store.removeFromWishlist(productId);
  }

  clearWishlist(): void {
    this.store.clearWishlist();
  }
}
