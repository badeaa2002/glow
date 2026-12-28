import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import {ContactComponent} from './pages/contact/contact.component';
import {CategoriesComponent} from './pages/categories/categories.component';
import {AdminComponent} from './pages/admin/admin.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { CartComponent } from './pages/cart/cart.component';
import { adminGuard } from './admin.guard';
export const routes: Routes = [
  {path:'home',component:HomeComponent,title:'home'},
  { path: 'contact', component: ContactComponent ,title:'contact'},
  { path: 'categories', component: CategoriesComponent ,title:'categories' },
  { path: 'admin', component: AdminComponent,title:'admin',canActivate: [adminGuard],},
  { path: 'login', component:LoginComponent ,title:'login'},
  { path: 'register', component: RegisterComponent ,title:'register' },
  {path:'cart', component: CartComponent ,title:'cart'},
  { path: '**', component: HomeComponent }
];
