import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar.component';
import { Footer } from './shared/footer/footer.component';

@Component({
  imports: [RouterOutlet,Navbar,Footer],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {

}
