import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import {ContactComponent} from './pages/contact/contact.component';
import {CategoriesComponent} from './pages/categories/categories.component';
import {AdminComponent} from './pages/admin/admin.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { CartComponent } from './pages/cart/cart.component';
export const routes: Routes = [
  { path: 'contact', component: ContactComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'login', component:LoginComponent},
  { path: 'register', component: RegisterComponent },
  {path:'cart', component: CartComponent},
  { path: '**', component: HomeComponent }
];
