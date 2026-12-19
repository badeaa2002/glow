import { Component, input, output } from '@angular/core';
import { Product } from './product.model';
import { Role } from '../../shared/users/users.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  styleUrl: './productsCard.component.scss',
  templateUrl: './productsCard.component.html',
})
export class ProductsComponent {

  product = input.required<Product>();

  showDeleteButton = input(false);
  currentUser = input<any>(null);

  delete = output<number>();
  addToCart = output<Product>();

  Role = Role;
}