import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../products.service';

@Component({
  selector: 'app-cart-summary',
  imports: [CurrencyPipe],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.scss'
})
export class CartSummaryComponent {
  private productService = inject(ProductService);

  cartItems = this.productService.cartItems;

  subtotal = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  shipping = 0;

  total = computed(() => this.subtotal() + this.shipping);
}