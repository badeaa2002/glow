
import { Component, computed, inject, signal, OnInit, DestroyRef } from '@angular/core';

import { ProductService } from '../products.service';
import { AuthenticationService } from '../../shared/users/auth.service';
import { Role } from '../../shared/users/users.model';
import { AddNewProduct } from './add-new-product/add-new-product.component';
import { ProductDisplayComponent } from '../product-display/product-display.component';
import { Product } from '../products-card/product.model';

@Component({
  imports: [AddNewProduct, ProductDisplayComponent],
  selector: 'app-categories',
  styleUrl: './categories.component.scss',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  private productService = inject(ProductService);
  private authService = inject(AuthenticationService);
  private destroyRef = inject(DestroyRef);

  currentUser = this.authService.currentUser;
  Role = Role;

  products = signal<Product[]>([]);

  showAddProduct = signal(false);

  ngOnInit() {
    const subscription = this.productService.getProducts().subscribe({
      next: (response) => {
        this.products.set(response.data);
      },
      error: (error: Error) => {
        console.error(error.message);
      }
    });
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onDelete(productId: string) {
  this.productService.deleteProduct(productId).subscribe({
    next: () => {
      this.products.update(products =>
        products.filter(product => product.id !== productId)
      );
    },
    error: error => {
      console.error('Error deleting product:', error);
    }
  });
}

onProductAdded(product: Product) {
  this.products.update(products => [...products, product]);
}
  onClose() {
    this.showAddProduct.set(false);
  }

  skinProducts = computed(() =>
    this.products().filter(p => p.category === 'skin')
  );

  makeupProducts = computed(() =>
    this.products().filter(p => p.category === 'makeup')
  );

  hairProducts = computed(() =>
    this.products().filter(p => p.category === 'hair')
  );
}
