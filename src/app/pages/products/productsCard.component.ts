import { Component, inject, input, Signal, signal } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../../shared/users/users.model';
import { AuthenticationService } from '../../shared/users/auth.service';
import { ProductService } from '../products.service';
import { CurrencyPipe } from '@angular/common';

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

  products = input.required<Product[]>();

  currentUser = this.authService.currentUser;
  Role = Role;

  onDelete(productId: number) {
    this.productService.deleteProduct(productId);
  }
  onAddToCart(product: Product) {
  this.productService.addToCart(product);
}
}
