import { computed, inject } from '@angular/core';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { PRODUCTS, type Product } from './pages/products-grid/products.mappings';
import { Toaster } from './services/toaster';

export type Order = {
  id: string;
  date: Date;
  items: ProductCartItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
};

export type AppState = {
  products: Product[];
  category: string;
  searchQuery: string;
  wishlistItems: Product[];
  cartItems: ProductCartItem[];
  orders: Order[];
  sidenavOpened: boolean;
};

export type ProductCartItem = {
  product: Product;
  quantity: number;
};

export const AppStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    products: PRODUCTS,
    category: 'all',
    searchQuery: '',
    wishlistItems: [],
    cartItems: [],
    orders: [],
    sidenavOpened: true,
  } as AppState),
  withComputed(({ products, category, searchQuery, wishlistItems, cartItems }) => ({
    filteredProducts: computed(() => {
      let filtered = products();

      if (category() !== 'all') {
        filtered = filtered.filter((p) => p.category.toLowerCase() === category()?.toLowerCase());
      }

      if (searchQuery()) {
        const query = searchQuery().toLowerCase();
        filtered = filtered.filter(
          (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query),
        );
      }

      return filtered;
    }),
    categories: computed(() => {
      return [
        'all',
        ...products()
          .map((p) => p.category)
          .filter((v, i, a) => a.indexOf(v) === i),
      ];
    }),
    wishListCount: computed(() => wishlistItems().length),
    cartCount: computed(() => {
      return cartItems().reduce((total, item) => total + item.quantity, 0);
    }),
    cartSubtotal: computed(() => calculateCartSubtotal(cartItems())),
    cartTax: computed(() => calculateCartSubtotal(cartItems()) * 0.14),
    cartTotal: computed(
      () => calculateCartSubtotal(cartItems()) + calculateCartSubtotal(cartItems()) * 0.14,
    ),
  })),
  withMethods((store, toaster = inject(Toaster)) => ({
    toggleSidenav: () => {
      patchState(store, { sidenavOpened: !store.sidenavOpened() });
    },
    setCategory: signalMethod<string>((category) => {
      patchState(store, { category });
    }),
    setSearchQuery: signalMethod<string>((searchQuery) => {
      patchState(store, { searchQuery });
    }),
    addToWishlist: (product: Product) => {
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { wishlistItems: updatedWishlistItems });

      toaster.success(`Product added to wishlist!`);
    },
    removeFromWishlist: (productId: string) => {
      patchState(store, { wishlistItems: store.wishlistItems().filter((p) => p.id !== productId) });

      toaster.success(`Product removed from wishlist!`);
    },
    clearWishlist: () => {
      patchState(store, { wishlistItems: [] });

      toaster.success(`Wishlist cleared!`);
    },
    addToCart: (product: Product) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const existingItem = draft.find((item) => item.product.id === product.id);
        if (existingItem) {
          existingItem.quantity += 1;
          return;
        }

        const cartItem: ProductCartItem = {
          product,
          quantity: 1,
        };
        draft.push(cartItem);
      });

      patchState(store, { cartItems: updatedCartItems });

      toaster.success(`Product added to cart!`);
    },
    removeFromCart: (productId: string) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const existingItem = draft.find((item) => item.product.id === productId);
        if (existingItem) {
          existingItem.quantity -= 1;

          if (existingItem.quantity <= 0) {
            const index = draft.findIndex((item) => item.product.id === productId);
            if (index !== -1) {
              draft.splice(index, 1);
            }
          }
        }
      });

      patchState(store, { cartItems: updatedCartItems });

      toaster.success(`Product removed from cart!`);
    },
    increaseQuantity: (productId: string) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const existingItem = draft.find((item) => item.product.id === productId);
        if (existingItem) {
          existingItem.quantity += 1;
        }
      });

      patchState(store, { cartItems: updatedCartItems });
    },
    decreaseQuantity: (productId: string) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const existingItem = draft.find((item) => item.product.id === productId);
        if (existingItem && existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        }
      });

      patchState(store, { cartItems: updatedCartItems });
    },
    createOrder: () => {
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substring(7).toUpperCase()}`,
        date: new Date(),
        items: [...store.cartItems()],
        total: store.cartTotal(),
        status: 'processing',
      };

      patchState(store, {
        orders: [...store.orders(), newOrder],
        cartItems: [],
      });
    },
  })),
  withMethods((store, toaster = inject(Toaster)) => ({
    addWishlistToCart: () => {
      const wishlistItems = store.wishlistItems();
      wishlistItems.forEach((product: Product) => {
        (store as any).addToCart(product);
      });

      patchState(store, { wishlistItems: [] });

      toaster.success(`All wishlist items added to cart!`);
    },
  })),
);

function calculateCartSubtotal(cartItems: ProductCartItem[]): number {
  return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
