import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service'; // Your service location might be different

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  
  userName: string;
  firstName: string;
  address: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;

  constructor(private authService: AuthService) {}

  register() {
    console.log("gtktuftdjfjctsduukdhvlzihvuzdgcvzjgdlldzhivzidfkglzcajsf")
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.authService.register(this.firstName, this.lastName, this.email, this.password,this.userName, this.address).subscribe(
      (response) => {
        console.log(response);
        alert('Registration successful');
        // Redirect to login or other actions
      },
      (error) => {
        console.error(error);
        alert('Registration failed');
      }
    );
  }
}
