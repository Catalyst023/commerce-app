import { computed } from '@angular/core';
import { App } from './app';
import { PRODUCTS, type Product } from './pages/products-grid/products.mappings';
import {
  signalStore,
  withState,
  withComputed,
  withMethods,
  patchState,
  signalMethod,
} from '@ngrx/signals';

export type AppState = {
  products: Product[];
  category: string;
};

export const AppStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    products: PRODUCTS,
    category: 'all',
  }),
  withComputed(({ products, category }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category.toLowerCase() === category()?.toLowerCase());
    }),
    categories: computed(() => {
      return [
        'all',
        ...products()
          .map((p) => p.category)
          .filter((v, i, a) => a.indexOf(v) === i),
      ];
    }),
  })),
  withMethods((store) => ({
    setCategory: signalMethod<string>((category) => {
      patchState(store, { category });
    }),
  })),
);
