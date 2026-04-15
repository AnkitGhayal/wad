import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private user: User | null = null;

  register(user: User) {
    this.user = user;
    alert("Registration Successful!");
  }

  login(email: string, password: string): boolean {
    if (this.user && this.user.email === email && this.user.password === password) {
      alert("Login Successful!");
      return true;
    }
    alert("Invalid Credentials!");
    return false;
  }

  getUser() {
    return this.user;
  }
}