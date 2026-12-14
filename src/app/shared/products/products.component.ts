import { Component, inject, input } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../users/users.model';
import { AuthenticationService } from '../users/auth.service';
import { ProductService } from '../../pages/products.service';
@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.component.scss',
  templateUrl: './productsCard.component.html',
})
export class ProductsComponent {
[x: string]: any;
product() {
throw new Error('Method not implemented.');
}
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

