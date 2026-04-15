import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { User } from '../../models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,              // ✅ REQUIRED
  imports: [FormsModule],        // ✅ FIXES ngModel error
  templateUrl: './register.html'
})
export class RegisterComponent {

  user: User = new User();

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.auth.register(this.user);
    this.router.navigate(['/login']);
  }
}