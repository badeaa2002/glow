import { type Newproduct, type Product } from '../shared/products/product.model';
import { Injectable, signal } from '@angular/core';
import { products } from '../shared/products/dummyData';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products = signal<Product[]>([]);

  constructor() {
    this.products.set(
      JSON.parse(localStorage.getItem('products') || '[]')
    );

    if (this.products().length === 0) {
      this.products.set(products);
      this.saveProducts();
    }
  }

  getProducts() {
    return this.products;
  }

  addProduct(productData: Newproduct) {
    const newId = this.products().length > 0
      ? Math.max(...this.products().map(p => p.id)) + 1
      : 1;

    const newProduct: Product = {
      id: newId,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      image: productData.image,
      category: productData.category,
    };

    this.products.update(products => [...products, newProduct]);

    this.saveProducts();
  }

  deleteProduct(id: number) {
    this.products.update(products =>
      products.filter(product => product.id !== id)
    );

    this.saveProducts();
  }

  private saveProducts() {
    localStorage.setItem('products', JSON.stringify(this.products()));
  }
}