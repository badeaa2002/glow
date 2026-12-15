import { Component, inject} from '@angular/core';
import { ProductService } from '../../products.service';

import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-items',
  styleUrl: './items.component.scss',
  templateUrl: './items.component.html',
})
export class ItemsComponent {
  private productService = inject(ProductService);
  cartItems = this.productService.getCartItems();
  removeItem(productId: number) {
    this.productService.removeFromCart(productId);
  }
  updateCartQuantity(productId: number, quantity: number) {
    this.productService.updateQuantity(productId, quantity);
  }
}
