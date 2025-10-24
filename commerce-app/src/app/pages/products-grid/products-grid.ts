import { TitleCasePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
import { ProductCard } from '../../components/product-card/product-card';
import { Product } from './products.mappings';

@Component({
  selector: 'app-products-grid',
  imports: [TitleCasePipe, ProductCard, MatSidenavModule, MatNavList, MatListItem, RouterLink],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export default class ProductsGrid {
  store = inject(AppStore);
  category = input<string>('all');

  constructor() {
    this.store.setCategory(this.category);
  }

  addToCart(product: Product) {
    console.log('Add to cart clicked for product:', product);
  }
}
