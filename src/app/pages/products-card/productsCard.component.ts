import { Component, input, output, inject } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../../shared/users/users.model';
import { AuthenticationService } from '../../shared/users/auth.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  styleUrl: './productsCard.component.scss',
  templateUrl: './productsCard.component.html',
})
export class ProductsComponent {

  private authService = inject(AuthenticationService);

  product = input.required<Product>();
  showDeleteButton = input(false);

  currentUser = this.authService.currentUser;

  delete = output<string>();
  addToCart = output<Product>();

  Role = Role;
}