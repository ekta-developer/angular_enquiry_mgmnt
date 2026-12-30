
import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { Common } from './services/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private router = inject(Router);

  commonSr = inject(Common);

  loggedUserName: string = '';

  constructor() {
     this.readLoggedUserData();
    this.commonSr.$onLogin.subscribe(() => {
     next:()=>{

     }
    });

  
  }

readLoggedUserData(){
    const local = localStorage.getItem('enquiryApp');

    if (local !== null) {
      this.loggedUserName = local;
    }
}


  isLoginRoute(): boolean {
    return this.router.url.split('?')[0] === '/login';
  }
}
