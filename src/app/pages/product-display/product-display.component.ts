import { Component, computed, inject, input } from '@angular/core';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductService } from '../products.service';
import { ProductsComponent } from '../products-card/productsCard.component';
import { Product } from '../products-card/product.model';

@Component({
  selector: 'app-product-display',
  standalone: true,
  imports: [NgbCarouselModule, ProductsComponent],
  templateUrl: './product-display.component.html',
  styleUrl: './product-display.component.scss'
})
export class ProductDisplayComponent {

  private productService = inject(ProductService);
  productsInput = input<Product[] | null>(null);

  products = this.productService.getProducts();

  showDeleteButton = input(false);

  onAddToCart(product: Product) {
    this.productService.addToCart(product);
  }

  onDelete(productId: number) {
    this.productService.deleteProduct(productId);
  }
  productSlides = computed(() => {
  const products = this.products();

  const slides = [];

  for (let i = 0; i < products.length; i += 3) {
    slides.push(products.slice(i, i + 3));
  }

  return slides;
});
}