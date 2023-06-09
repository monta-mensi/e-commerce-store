import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service'; // Your service location might be different
import { Router } from '@angular/router'; // Import Router from @angular/router

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  userName: string;
  password: string;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
  

    this.authService.login(this.userName,this.password).subscribe(
      (response) => {
        console.log(response);
        sessionStorage.setItem('username', this.userName)
        
        // Redirect to home 
        this.router.navigate(['/home']); 
      },
      (error) => {
        console.error(error);
        alert('login failed');
      }
    );
  }
}
