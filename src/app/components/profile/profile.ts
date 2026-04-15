import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-profile',
  standalone: true,              // ✅ REQUIRED
  imports: [CommonModule],       // ✅ FIXES *ngIf error
  templateUrl: './profile.html'
})
export class ProfileComponent {

  user: User | null = null;

  constructor(private auth: AuthService) {
    this.user = this.auth.getUser();
  }
}