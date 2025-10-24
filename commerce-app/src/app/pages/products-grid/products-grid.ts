import { Component, computed, input, signal } from '@angular/core';
import { Product, PRODUCTS } from './products.mappings';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListItem, MatNavList } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-products-grid',
  imports: [TitleCasePipe, ProductCard, MatSidenavModule, MatNavList, MatListItem, RouterLink],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export default class ProductsGrid {
  category = input<string>('all');
  products = signal<Product[]>(PRODUCTS);
  filteredProducts = computed<Product[]>(() => {
    if (this.category() === 'all') return this.products();

    return this.products().filter(
      (p) => p.category.toLowerCase() === this.category()?.toLowerCase(),
    );
  });
  categories = signal<string[]>([
    'all',
    ...this.products()
      .map((p) => p.category)
      .filter((v, i, a) => a.indexOf(v) === i),
  ]);

  addToCart(product: Product) {
    console.log('Add to cart clicked for product:', product);
  }
}
