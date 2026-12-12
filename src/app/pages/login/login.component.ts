import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../../shared/users/auth.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class LoginComponent {

 email: string = '';
 password: string = '';
 private authService = inject(AuthenticationService);
 private router = inject(Router);

 onSubmit() {
   const result = this.authService.login(this.email, this.password);
     if (result) {
    this.router.navigate(['/home']);
  } else {
    console.log('Invalid email or password');
  }
 }
}
