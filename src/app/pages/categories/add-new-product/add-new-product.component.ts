import { Component, inject, output, signal } from '@angular/core';
import { ProductService } from '../../products.service';
import { FormsModule } from '@angular/forms';
import { Product } from '../../products-card/product.model';

@Component({
  imports: [FormsModule],
  selector: 'app-add-new-product',
  styleUrl: './add-new-product.component.scss',
  templateUrl: './add-new-product.component.html',
})
export class AddNewProduct {
  enteredName = signal('');
  enteredDescription = signal('');
  enteredPrice = signal(0);
  enteredImage = signal('');
  enteredCategory = signal('');

  close = output<void>();
  productAdded = output<Product>();

  private productService = inject(ProductService);

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    const newProduct = {
      name: this.enteredName(),
      description: this.enteredDescription(),
      price: this.enteredPrice(),
      image: this.enteredImage(),
      category: this.enteredCategory(),
    };

    this.productService.addProduct(newProduct).subscribe({
      next: (response) => {
        const newProduct = response.data;

        this.productService.products.update((products) => [...products, newProduct]);

        switch (newProduct.category) {
          case 'skin':
            this.productService.skinProducts.update((products) => [...products, newProduct]);
            break;

          case 'makeup':
            this.productService.makeupProducts.update((products) => [...products, newProduct]);
            break;

          case 'hair':
            this.productService.hairProducts.update((products) => [...products, newProduct]);
            break;
        }

        this.productAdded.emit(response.data);
        this.close.emit();
      },
      error: (error) => console.error('Error adding product:', error),
    });
  }
}
