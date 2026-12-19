import { Component, computed, inject, input, signal, OnInit, output } from '@angular/core';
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

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (response) => {
        this.allProducts.set(response.data);
      },
      error: (error) => console.error(error),
    });
  }

  productsInput = input<Product[] | null>(null);
  allProducts = signal<Product[]>([]);

  products = computed(() => this.productsInput() ?? this.allProducts());

  showDeleteButton = input(false);

  delete = output<string>();

  onDelete(productId: string) {
    this.delete.emit(productId);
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
