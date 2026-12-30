import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Common } from '../../services/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  userLogin: any = {
    username: '',
    password: '',
  };

  router = inject(Router);
  commonSr = inject(Common);

  onLogin() {
    if (this.userLogin.username === 'admin' && this.userLogin.password === 'admin') {
      alert('Login successful');
      localStorage.setItem('enquiryApp', this.userLogin.username);
      this.commonSr.$onLogin.next();
      this.router.navigateByUrl('/status');
    } else {
      alert('Invalid username or password');
    }
  }
}
