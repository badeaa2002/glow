import { Injectable, inject, signal } from '@angular/core';
import { type Newproduct, type Product } from './products-card/product.model';

import { HttpClient } from '@angular/common/http';


@Injectable({ providedIn: 'root' })
export class ProductService {
  private headers = {
    'x-api-key': 'ae1090c3e0c847f7af132cf7e55de573',
  };
  private http = inject(HttpClient);

  products = signal<Product[]>([]);

  getProducts() {
    return this.http.get<{ data: Product[] }>(
      'https://api.mockapi.com/products',
      { headers: this.headers }
    );
  }

  addProduct(product: Newproduct) {
    return this.http.post<{ data: Product }>(
      'https://api.mockapi.com/products',
      product,
      { headers: this.headers }
    );
  }

  deleteProduct(id: string) {
    return this.http.delete(
      `https://api.mockapi.com/products/${id}`,
      { headers: this.headers }
    );
  }
}