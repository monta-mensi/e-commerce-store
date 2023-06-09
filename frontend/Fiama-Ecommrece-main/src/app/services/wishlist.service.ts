import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private baseUrl = 'http://localhost:8000';  // adjust the base URL if needed

  constructor(private http: HttpClient) { }

  getWishlist(clientId: number) {
    return this.http.get(`${this.baseUrl}/wishlists/${clientId}/`);
  }

  addToWishlist(product: any) {
    return this.http.post(`${this.baseUrl}/wishlistitems/`, product);
  }

  removeFromWishlist(itemId: number) {
    return this.http.delete(`${this.baseUrl}/wishlistitems/${itemId}/`);
  }

  // add more methods as needed
}
