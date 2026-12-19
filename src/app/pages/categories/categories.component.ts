
import {
  Component,
  inject,
  signal
} from '@angular/core';

import { AuthenticationService } from '../../shared/users/auth.service';
import { Role } from '../../shared/users/users.model';
import { AddNewProduct } from './add-new-product/add-new-product.component';
import { ProductDisplayComponent } from '../product-display/product-display.component';

@Component({
  imports: [AddNewProduct, ProductDisplayComponent],
  selector: 'app-categories',
  styleUrl: './categories.component.scss',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {

  private authService = inject(AuthenticationService);

  currentUser = this.authService.currentUser;
  Role = Role;

  showAddProduct = signal(false);

  onProductAdded() {
    this.showAddProduct.set(false);
  }

  onClose() {
    this.showAddProduct.set(false);
  }
}
