import { Component, inject, input } from '@angular/core';
import { Role } from '../users/users.model';
import { AuthenticationService } from '../users/auth.service';
import { ProductService } from '../../pages/products.service';
@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './productsCard.component.scss',
  templateUrl: './productsCard.component.html',
})
export class ProductsComponent {

  showDeleteButton = input(false);

  private productService = inject(ProductService);
  private authService = inject(AuthenticationService);

  products = this.productService.getProducts();

  currentUser = this.authService.currentUser;
  Role = Role;

  onDelete(productId: number) {
    this.productService.deleteProduct(productId);
  }
}

