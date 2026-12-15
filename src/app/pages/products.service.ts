
import { Injectable, signal, computed } from '@angular/core';
import { CartItem, type Newproduct, type Product } from './products/product.model';
import { products } from './products/dummyData';

@Injectable({ providedIn: 'root' })
export class ProductService {
  // Products
  private products = signal<Product[]>([]);

  // Cart
  private cartItems = signal<CartItem[]>(
    JSON.parse(localStorage.getItem('cartItems') || '[]')
  );

  constructor() {
    this.products.set(
      JSON.parse(localStorage.getItem('products') || '[]')
    );

    if (this.products().length === 0) {
      this.products.set(products);
      this.saveProducts();
    }
  }

  // Products functionality
  getProducts() {
    return this.products;
  }

  addProduct(productData: Newproduct) {
    const newId =
      this.products().length > 0
        ? Math.max(...this.products().map((p) => p.id)) + 1
        : 1;

    const newProduct: Product = {
      id: newId,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      image: productData.image,
      category: productData.category,
    };

    this.products.update((products) => [...products, newProduct]);

    this.saveProducts();
  }

  deleteProduct(id: number) {
    this.products.update((products) =>
      products.filter((product) => product.id !== id)
    );

    this.saveProducts();
  }

  private saveProducts() {
    localStorage.setItem('products', JSON.stringify(this.products()));
  }

  // Cart functionality
  getCartItems() {
    return this.cartItems;
  }

  addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...items,
        {
          id: product.id,
          image: product.image,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });

    this.saveCart();
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity < 1) return;

    this.cartItems.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );

    this.saveCart();
  }

  removeFromCart(id: number) {
    this.cartItems.update((items) =>
      items.filter((item) => item.id !== id)
    );

    this.saveCart();
  }

    // Calculate subtotal automatically
  subtotal = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  private saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems()));
  }
}
