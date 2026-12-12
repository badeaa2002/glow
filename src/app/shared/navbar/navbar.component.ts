import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthenticationService } from '../users/auth.service';
import { Role } from '../users/users.model';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.component.scss',
  templateUrl: './navbar.component.html',
})
export class Navbar {
  private authService = inject(AuthenticationService);
  currentUser = this.authService.currentUser;
  Role = Role;
  onLogout() {
    this.authService.logout();
  }
}