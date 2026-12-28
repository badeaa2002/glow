
import { Injectable, inject, signal } from '@angular/core';
import { CartItem, type Newproduct, type Product } from './products-card/product.model';
import { ApiService } from './api.service';
import { HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = inject(ApiService);

  products = signal<Product[]>([]);
  skinProducts = signal<Product[]>([]);
  makeupProducts = signal<Product[]>([]);
  hairProducts = signal<Product[]>([]);
  cartItems=signal<CartItem[]>([]);

  getProducts(category?: string) {
    if (!category) {
      return this.api.get<Product[]>('products');
    }

    const params = new HttpParams().set('category', category);

    return this.api.getWithParams<Product[]>('products', params);
  }

  getSkinProducts() {
    this.getProducts('skin').subscribe({
      next: (response) => this.skinProducts.set(response),
      error: (error) => console.error(error),
    });
  }

  getMakeupProducts() {
    this.getProducts('makeup').subscribe({
      next: (response) => this.makeupProducts.set(response),
      error: (error) => console.error(error),
    });
  }

  getHairProducts() {
    this.getProducts('hair').subscribe({
      next: (response) => this.hairProducts.set(response),
      error: (error) => console.error(error),
    });
  }

  addProduct(product: Newproduct) {
    return this.api.post<Product>('products', product);
  }

  deleteProduct(id: string) {
    return this.api.delete<Product>(`products/${id}`);
  }

 getCartItems() {
  return this.api.get<CartItem[]>('cart').subscribe({
    next: (response) => this.cartItems.set(response),
    error: (error) => console.error(error)
  });
}

addToCart(item: CartItem) {
  return this.api.post<CartItem>('cart', item).subscribe({
    next: (response) => {
      this.cartItems.update(items => [...items, response]);
    },
    error: (error) => console.error(error)
  });
}

removeCartItem(id: string) {
  return this.api.delete<CartItem>(`cart/${id}`).subscribe({
    next: () => {
      this.cartItems.update(items =>
        items.filter(item => item.id !== id)
      );
    },
    error: error => console.error('Error deleting cart item:', error)
  });
}
}

