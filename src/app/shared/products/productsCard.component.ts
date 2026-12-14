import { Component, inject, input,Signal,signal } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../users/users.model';
import { AuthenticationService } from '../users/auth.service';
import { ProductService } from './products.service';
@Component({
  imports: [CurrencyPipe],
  selector: 'app-products',
  styleUrl: './productsCard.component.scss',
 templateUrl: './productsCard.component.html',
})
export class ProductsComponent {

  showDeleteButton = input(false);

  private productService = inject(ProductService);
  private authService = inject(AuthenticationService);

  products: Signal<Product[]> = this.productService.getProducts();

  currentUser = this.authService.currentUser;
  Role = Role;

  onDelete(productId: number) {
    this.productService.deleteProduct(productId);
  }
}

