import { Injectable, signal } from '@angular/core';
import { User, Role } from './users.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = signal<User[]>([]);

  constructor() {
    this.loadUsers();
  }

  private loadUsers() {
    this.users.set(JSON.parse(localStorage.getItem('userlist') || '[]'));

    if (this.users().length === 0) {
      this.createDefaultUsers();
    }
  }

  private createDefaultUsers() {
    const admin: User = {
      id: 1,
      name: 'Admin',
      email: 'admin@glow.com',
      password: 'admin123',
      role: Role.Admin,
    };

    const manager: User = {
      id: 2,
      name: 'Manager',
      email: 'manager@glow.com',
      password: 'manager123',
      role: Role.Manager,
    };

    this.users.set([admin, manager]);

    localStorage.setItem('userlist', JSON.stringify(this.users()));
  }
   getUsers() {
    return this.users;
  }

  addUser(user: User) {
    this.users.update((users) => [...users, user]);
    localStorage.setItem('userlist', JSON.stringify(this.users()));
  }

  updateUserRole(userId: number, role: Role): void {
    this.users.update((users) =>
      users.map((user) => (user.id === userId ? { ...user, role } : user)),
    );
    localStorage.setItem('userlist', JSON.stringify(this.users()));
  }

 
}
