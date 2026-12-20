import {
  Component,
  inject,
  input,
  OnInit,
  computed
} from '@angular/core';

import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductService } from '../products.service';
import { ProductsComponent } from '../products-card/productsCard.component';
import { Product } from '../products-card/product.model';

@Component({
  selector: 'app-product-display',
  standalone: true,
  imports: [NgbCarouselModule, ProductsComponent],
  templateUrl: './product-display.component.html',
  styleUrl: './product-display.component.scss',
})
export class ProductDisplayComponent implements OnInit {

  private productService = inject(ProductService);

  showDeleteButton = input(false);
  category = input<string | null>(null);

  allProducts = computed(() => {
    const category = this.category();

    if (category === 'skin') {
      return this.productService.skinProducts();
    }

    if (category === 'makeup') {
      return this.productService.makeupProducts();
    }

    if (category === 'hair') {
      return this.productService.hairProducts();
    }

    return this.productService.products();
  });

  ngOnInit() {
    const category = this.category();

    if (category) {
      this.productService.getProductsByCategory(category);
    } else {
      this.productService.getProducts().subscribe({
        next: response => {
          this.productService.products.set(response.data);
        },
        error: error => console.error(error),
      });
    }
  }

  getSlides(products: Product[]) {
    const slides: Product[][] = [];

    for (let i = 0; i < products.length; i += 3) {
      slides.push(products.slice(i, i + 3));
    }

    return slides;
  }

  onDelete(productId: string) {
    this.productService.deleteProduct(productId).subscribe({
      next: () => {
        this.productService.products.update(products =>
          products.filter(product => product.id !== productId)
        );

        this.productService.skinProducts.update(products =>
          products.filter(product => product.id !== productId)
        );

        this.productService.makeupProducts.update(products =>
          products.filter(product => product.id !== productId)
        );

        this.productService.hairProducts.update(products =>
          products.filter(product => product.id !== productId)
        );
      },
      error: error => console.error('Error deleting product:', error),
    });
  }
}