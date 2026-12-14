import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthenticationService } from '../../shared/users/auth.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.component.scss',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private authService = inject(AuthenticationService);

  name = signal('');
  email = signal('');
  password = signal('');

  onSubmit() {
    const result = this.authService.register(this.name(), this.email(), this.password());

    if (result) {
      console.log('Account created successfully');
      this.name = signal('');
      this.email = signal('');
      this.password = signal('');
    } else {
      console.log('Email already exists');
    }
  }
}
