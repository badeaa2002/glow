import { Injectable, inject, signal } from '@angular/core';
import { type Newproduct, type Product } from './products-card/product.model';
import {ApiService} from './api.service'



@Injectable({ providedIn: 'root' })
export class ProductService {
  private api=inject(ApiService)
  products = signal<Product[]>([]);

  getProducts() {
    return this.api.get<{ data: Product[] }>(
      'products'
    );
  }

  addProduct(product: Newproduct) {
    return this.api.post<{data:Product}>(
      'products',product
    )
  }

  deleteProduct(id: string) {
    return this.api.delete<{data:Product}>(
      `products/${id}`,
    );
  }
}