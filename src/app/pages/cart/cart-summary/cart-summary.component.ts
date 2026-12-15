import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../products.service';


@Component({
  selector: 'app-cart-summary',
  imports: [CurrencyPipe],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.scss',
})
export class CartSummary {
  private productService = inject(ProductService);
    subtotal = this.productService.subtotal;

}