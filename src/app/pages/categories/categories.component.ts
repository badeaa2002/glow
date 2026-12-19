import { Component, computed, inject, signal } from '@angular/core';

import { ProductService } from '../products.service';
import { AuthenticationService } from '../../shared/users/auth.service';
import { Role } from '../../shared/users/users.model';
import { AddNewProduct } from './add-new-product/add-new-product.component';
import { ProductDisplayComponent } from '../product-display/product-display.component';

@Component({
  imports: [AddNewProduct, ProductDisplayComponent],
  selector: 'app-categories',
  styleUrl: './categories.component.scss',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  private productService = inject(ProductService);
  private authService = inject(AuthenticationService);

  currentUser = this.authService.currentUser;
  Role = Role;

  products = this.productService.getProducts();

  showAddProduct = signal(false);

  onClose() {
    this.showAddProduct.set(false);
  }

  skinProducts = computed(() =>
    this.products().filter(p => p.category === 'Skin Care')
  );

  makeupProducts = computed(() =>
    this.products().filter(p => p.category === 'Makeup')
  );

  hairProducts = computed(() =>
    this.products().filter(p => p.category === 'Hair Care')
  );
}