import { Component, inject, output, signal } from '@angular/core';
import { ProductService } from '../../../pages/products.service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add-new-product',
  styleUrl: './add-new-product.component.scss',
  templateUrl: './add-new-product.component.html',
})
export class AddNewProduct {
   enteredName = signal('');
  enteredDescription = signal('');
  enteredPrice = signal('');
  enteredImage = signal('');
  enteredCategory = signal('');

  close = output<void>();
  productAdded = output<void>();

  private productService = inject(ProductService);

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    this.productService.addProduct({
      name: this.enteredName(),
      description: this.enteredDescription(),
      price: this.enteredPrice(),
      image: this.enteredImage(),
      category: this.enteredCategory(),
    });

    this.productAdded.emit();
    this.close.emit();
  }
}
