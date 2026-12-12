import { Component, inject, input } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../users/users.model';
import { AuthenticationService } from '../users/auth.service';
import { ProductService } from './products.service';
@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.component.scss',
  templateUrl: './products.component.html',
})
export class ProductsComponent {
  product = input.required<Product>();
  showDeleteButton = input(false);

  private productService = inject(ProductService);
  private authService = inject(AuthenticationService);

  currentUser = this.authService.currentUser;
  Role = Role;

  onDelete() {
    this.productService.deleteProduct(this.product().id);
  }
}

