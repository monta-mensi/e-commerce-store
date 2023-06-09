import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/account';  // URL to your Django backend

  constructor(private http: HttpClient) { }

  register(first_name: string, last_name: string, email: string, password: string, username:string, address: string): Observable<any> {
    const url = `${this.apiUrl}/register/`;  // Change this to your registration endpoint
    const body = { username,password,email,first_name, last_name, address };

    return this.http.post(url, body);
  }

  login(username: string, password: string): Observable<any> {
    const url = `${this.apiUrl}/login/`;  // Change this to your login endpoint
    const body = { username, password };

    return this.http.post(url, body).pipe(
      tap((response: any) => {
        // Assuming your response looks like { token: 'JWT_TOKEN' }
        console.log(response)
        localStorage.setItem('jwt_access', response.access);
        localStorage.setItem('jwt_refresh', response.refresh);
      })
    );
  }

  isLoggedIn(): boolean {
    // Check if token exists
    return !!localStorage.getItem('jwt_access');
  }

  logout(): Observable<any> {
    // Remove the token
    localStorage.removeItem('jwt_access');
    localStorage.removeItem('jwt_refresh');

    // Return an observable for consistency
    return of({ success: true });
  }


  getUser(): any {
    const token = localStorage.getItem('jwt_access');
    if (!token) {
      return null;
    }

    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) {
      return null;
    }

    const payload = tokenParts[1];
    const rawPayload = atob(payload);  // Decode Base64Url
    const user = JSON.parse(rawPayload);

    return user;
  }
  getAuthToken(): any {
    const token = localStorage.getItem('jwt_access');
    if (!token) {
      return null;
    }
    return token
  }
}
