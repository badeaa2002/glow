
import {
  Component,
  computed,
  inject,
  input,
  output,
  OnInit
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
  styleUrl: './product-display.component.scss'
})
export class ProductDisplayComponent implements OnInit {

  private productService = inject(ProductService);

  allProducts = this.productService.products;

  groupByCategory = input(false);
  showDeleteButton = input(false);

  delete = output<string>();

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: response => {
        this.productService.products.set(response.data);
      },
      error: error => console.error(error)
    });
  }

  categoryGroups = computed(() => {
    const products = this.allProducts();

    if (!this.groupByCategory()) {
      return [{ name: 'All Products', products }];
    }

    return [
      {
        name: 'Skin Care',
        products: products.filter(p => p.category === 'skin')
      },
      {
        name: 'Makeup',
        products: products.filter(p => p.category === 'makeup')
      },
      {
        name: 'Hair Care',
        products: products.filter(p => p.category === 'hair')
      }
    ];
  });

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
      },
      error: error => console.error('Error deleting product:', error)
    });
  }
}
