import { Component, inject, signal } from '@angular/core';
import { ItemsComponent } from './items/items.component';
import { CartItem } from '../products-card/product.model';
import { ProductService } from '../products.service';
import { RouterLink } from '@angular/router';
import { CartSummary } from './cart-summary/cart-summary.component';

@Component({
  imports: [ItemsComponent, RouterLink, CartSummary],
  selector: 'app-cart',
  styleUrl: './cart.component.scss',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  private productService = inject(ProductService);

  cartItems = this.productService.getCartItems();
}
