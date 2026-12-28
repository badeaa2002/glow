import { Component, inject, input, OnInit, computed } from '@angular/core';

import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductService } from '../products.service';
import { ProductsComponent } from '../products-card/productsCard.component';
import { CartItem, Product } from '../products-card/product.model';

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

  ngOnInit() {
    const category = this.category();
    if (category === 'skin') {
      this.productService.getSkinProducts();
    } else if (category === 'makeup') {
      this.productService.getMakeupProducts();
    } else if (category === 'hair') {
      this.productService.getHairProducts();
    } else {
      this.productService.getProducts().subscribe({
        next: (response) => {
          this.productService.products.set(response);
        },
        error: (error) => console.error(error),
      });
    }
  }

  onDelete(productId: string) {
    this.productService.deleteProduct(productId).subscribe({
      next: () => {
        const removeProduct = (products: Product[]) => products.filter((p) => p.id !== productId);

        switch (this.category()) {
          case 'skin':
            this.productService.skinProducts.update(removeProduct);
            break;

          case 'makeup':
            this.productService.makeupProducts.update(removeProduct);
            break;

          case 'hair':
            this.productService.hairProducts.update(removeProduct);
            break;
        }

        this.productService.products.update(removeProduct);
      },
      error: (error) => console.error('Error deleting product:', error),
    });
  }

//addtocart
onAddToCart(item: CartItem) {
  this.productService.addToCart(item);
}

    allProducts = computed(() => {
    switch (this.category()) {
      case 'skin':
        return this.productService.skinProducts();

      case 'makeup':
        return this.productService.makeupProducts();

      case 'hair':
        return this.productService.hairProducts();

      default:
        return this.productService.products();
    }
  });

  getSlides(products: Product[]) {
    const slides: Product[][] = [];

    for (let i = 0; i < products.length; i += 3) {
      slides.push(products.slice(i, i + 3));
    }

    return slides;
  }

}
