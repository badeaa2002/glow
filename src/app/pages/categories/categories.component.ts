import { Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';

import { ProductService } from '../products.service';
import { ProductsComponent } from '../products/productsCard.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { AuthenticationService } from '../../shared/users/auth.service';
import { Role } from '../../shared/users/users.model';
import { AddNewProduct } from './add-new-product/add-new-product.component';

@Component({
  imports: [ProductsComponent, MatPaginator, AddNewProduct],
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

  // Pagination
  pageSize = 3;
  disabled = signal(false);
  hidePageSize = signal(true);

  currentPages = signal<Record<string, number>>({
    skin: 0,
    hair: 0,
    makeup: 0,
  });

  // Categories
  categories = ['skin', 'hair', 'makeup'];

  // Separate products by category
  categoryProducts = computed(() => {
    return this.categories.map((category) => ({
      name: category,
      products: this.products().filter((product) => product.category === category),
    }));
  });

  // Display products based on current page
  getDisplayedProducts(products: any[], category: string) {
    const start = this.currentPages()[category] * this.pageSize;

    return products.slice(start, start + this.pageSize);
  }

  // Handle pagination
  handlePageEvent(event: PageEvent, category: string) {
    this.currentPages.update((pages) => ({
      ...pages,
      [category]: event.pageIndex,
    }));
  }
}
