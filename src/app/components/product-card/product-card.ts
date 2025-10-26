import { NgClass } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { AppStore } from '../../app.store';
import type { Product } from '../../pages/products-grid/products.mappings';

@Component({
  selector: 'app-product-card',
  imports: [NgClass],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  store = inject(AppStore);
  product = input.required<Product>();
}
