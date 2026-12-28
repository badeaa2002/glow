
import { Injectable, inject, signal } from '@angular/core';
import { UserService } from './user.service';
import { Role, User } from './users.model';
import { ProductService } from '../../pages/products.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {

  private userService = inject(UserService);
 private productService=inject(ProductService)
  currentUser = signal<User | null>(null);


  constructor() {
    const user = localStorage.getItem('currentUser');

    if (user) {
      this.currentUser.set(JSON.parse(user));
    }
  }

  // Login
  login(email: string, password: string): boolean {

    const users = this.userService.getUsers()();
    const matchedUser = users.find(
      user =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (!matchedUser) {
      return false;
    }

    this.currentUser.set(matchedUser);

    localStorage.setItem(
      'currentUser',
      JSON.stringify(matchedUser)
    );

    return true;
  }

  // Register
  register(name: string, email: string, password: string): boolean {

    const users = this.userService.getUsers()();
    const emailExists = users.some(
      user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      return false;
    }

    const newUser: User = {
      id: Math.max(0, ...users.map(user => user.id)) + 1,
      name,
      email,
      password,
      role: Role.User
    };
    this.userService.addUser(newUser);
    return true;
  }

  // Logout
 logout(): void {
  this.currentUser.set(null);
  localStorage.removeItem('currentUser');

  this.productService.cartItems.set([]);
}

}
