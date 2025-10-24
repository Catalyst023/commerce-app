import { Component, input, output } from '@angular/core';
import type { Product } from '../../pages/products-grid/products.mappings';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-product-card',
  imports: [MatIcon, MatButton],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  product = input.required<Product>();

  addToCartClicked = output<Product>();
}
