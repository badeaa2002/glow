import { Injectable, inject, signal } from '@angular/core';
import { type Newproduct, type Product } from './products-card/product.model';
import { ApiService } from './api.service';
import { HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = inject(ApiService);

  products = signal<Product[]>([]);
  skinProducts = signal<Product[]>([]);
  makeupProducts = signal<Product[]>([]);
  hairProducts = signal<Product[]>([]);

  getProducts(category?: string) {
    if (!category) {
      return this.api.get<{ data: Product[] }>('products');
    }
    const params = new HttpParams().set('category', category);
    return this.api.getWithParams<{ data: Product[] }>('products', params);
  }

  getSkinProducts() {
  this.getProducts('skin').subscribe({
    next: (response) => {
      this.skinProducts.set(response.data);
    },
    error: (error) => console.error(error),
  });
}

getMakeupProducts() {
  this.getProducts('makeup').subscribe({
    next: (response) => {
      this.makeupProducts.set(response.data);
    },
    error: (error) => console.error(error),
  });
}

getHairProducts() {
  this.getProducts('hair').subscribe({
    next: (response) => {
      this.hairProducts.set(response.data);
    },
    error: (error) => console.error(error),
  });
}
  addProduct(product: Newproduct) {
    return this.api.post<{ data: Product }>('products', product);
  }

  deleteProduct(id: string) {
    return this.api.delete<{ data: Product }>(`products/${id}`);
  }
}
