import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductDisplayComponent } from '../product-display/product-display.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductDisplayComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent {}