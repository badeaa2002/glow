import { Component, computed, inject, signal } from '@angular/core';
import { ProductsComponent } from '../products/productsCard.component';
import { ProductService } from '../products.service';
import { ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatPaginator, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-home',
  imports: [ProductsComponent, MatPaginator, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent {
  private productService = inject(ProductService);

  products = this.productService.getProducts();

 length = computed(() => this.products().length);
pageSize = signal(3);
currentPage = signal(0);

disabled = signal(false);
hidePageSize = signal(true);

displayedProducts = computed(() => {
  const start = this.currentPage() * this.pageSize();

  return this.products().slice(
    start,
    start + this.pageSize()
  );
});

handlePageEvent(event: PageEvent) {
  this.currentPage.set(event.pageIndex);
  this.pageSize.set(event.pageSize);
}
}
