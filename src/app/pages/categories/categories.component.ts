
import { Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { ProductService } from '../../shared/products/products.service';
import { ProductsComponent } from '../../shared/products/products.component';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { AuthenticationService } from '../../shared/users/auth.service';
import { Role } from '../../shared/users/users.model';
import { AddNewProduct } from '../../shared/products/add-new-product/add-new-product.component';

@Component({
  imports: [ProductsComponent, NgbPagination, AddNewProduct],
  selector: 'app-categories',
  styleUrl: './categories.component.scss',
  templateUrl: './categories.component.html',
   encapsulation: ViewEncapsulation.None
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
  pageSize = 3;

  // Separate pages for each category
  skinPage = signal(1);
  hairPage = signal(1);
  makeupPage = signal(1);

  // Filter products by category
  skinProducts = computed(() =>
    this.products().filter(product => product.category === 'skin')
  );

  hairProducts = computed(() =>
    this.products().filter(product => product.category === 'hair')
  );

  makeupProducts = computed(() =>
    this.products().filter(product => product.category === 'makeup')
  );

  // Pagination for Skin
  displayedSkinProducts = computed(() => {
    const start = (this.skinPage() - 1) * this.pageSize;
    return this.skinProducts().slice(start, start + this.pageSize);
  });

  // Pagination for Hair
  displayedHairProducts = computed(() => {
    const start = (this.hairPage() - 1) * this.pageSize;
    return this.hairProducts().slice(start, start + this.pageSize);
  });

  // Pagination for Makeup
  displayedMakeupProducts = computed(() => {
    const start = (this.makeupPage() - 1) * this.pageSize;
    return this.makeupProducts().slice(start, start + this.pageSize);
  });

}
