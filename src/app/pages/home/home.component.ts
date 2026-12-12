
import { Component, computed, inject, signal } from '@angular/core';
import { ProductsComponent } from '../../shared/products/products.component';
import { ProductService } from '../../shared/products/products.service';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ProductsComponent, NgbPagination, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HomeComponent {
  private productService = inject(ProductService);

  products = this.productService.getProducts();

  currentPage = signal(1);
  pageSize = 4;

  displayedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.products().slice(
      start,
      start + this.pageSize
    );
  });

  onPageChange(page: number) {
    this.currentPage.set(page);
  }
}
