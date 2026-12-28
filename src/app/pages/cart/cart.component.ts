import { Component, inject, signal } from '@angular/core';
import { ItemsComponent } from './items/items.component';

import { RouterLink } from '@angular/router';
import {  CartSummaryComponent } from './cart-summary/cart-summary.component';
import { ProductService } from '../products.service';

@Component({
  imports: [ItemsComponent, RouterLink, CartSummaryComponent],
  selector: 'app-cart',
  styleUrl: './cart.component.scss',
  templateUrl: './cart.component.html',
})
export class CartComponent {

  private service = inject(ProductService);

  cartItems = this.service.cartItems;

  ngOnInit() {
    this.service.getCartItems();
  }
}
