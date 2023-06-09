import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../service/auth.service'; // Adjust this import to your file structure

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get the auth token from the service.
    const authToken = this.authService.getAuthToken();

    // Clone the request and replace the original headers with
    // cloned headers, updated with the authorization.
    if (authToken==null)
    {
      return next.handle(req);
    }
    const authReq = req.clone({
      headers: req.headers.set('Authorization', 'Bearer ' + authToken)
    });
    console.log(authReq.headers.get('Authorization'));
    // Send cloned request with header to the next handler.
    return next.handle(authReq);
  }
}
