import { Component, inject} from '@angular/core';
import { ProductService } from '../../products.service';



@Component({
  imports: [],
  selector: 'app-items',
  styleUrl: './items.component.scss',
  templateUrl: './items.component.html',
})
export class ItemsComponent  {

private service = inject(ProductService);

cartItems = this.service.cartItems;
onRemove(id: string) {
  this.service.removeCartItem(id);
}

}
