
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../shared/users/user.service';
import { Role } from '../../shared/users/users.model';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {

  private userService = inject(UserService);

  users = this.userService.getUsers();

  Role = Role;

  editingUserId: number | null = null;
  selectedRole: Role = Role.User;

  editUser(userId: number, role: Role) {
    this.editingUserId = userId;
    this.selectedRole = role;
  }

  saveRole(userId: number) {
    this.userService.updateUserRole(userId, this.selectedRole);
    this.editingUserId = null;
  }

  cancelEdit() {
    this.editingUserId = null;
  }

  getRoleName(role: Role | undefined): string {
    switch (role) {
      case Role.Admin:
        return 'Admin';
      case Role.Manager:
        return 'Manager';
      case Role.User:
        return 'User';
      default:
        return 'Unknown';
    }
  }
}
