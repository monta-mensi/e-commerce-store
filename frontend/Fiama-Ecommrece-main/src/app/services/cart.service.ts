import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/Cart.model';
import { Client } from '../models/Client.model';
import { Carts } from '../models/Carts.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private http: HttpClient) { }

  addToCart(product_id: string): Observable<any> {
    return this.http.post('http://localhost:8000/cart/cartitems/', { product_id });
  }

  getCartItems() {
    return this.http.get('http://localhost:8000/cart/cartitems/');
  }

  getCartItemById(id: any) {
    return this.http.get('http://localhost:8000/cart/cartitems/'+id+'/');
  }

  updateCartItem(cart:Cart, id:any) {
    return this.http.put('http://localhost:8000/cart/cartitems/'+id+'/', cart);
  }

  deleteCartItem(id: any) {
    return this.http.delete('http://localhost:8000/cart/cartitems/'+id+'/');
  }

  getCarts() {
    return this.http.get('http://localhost:8000/cart/carts/');
  }

  createCarts(carts: Carts) {
    return this.http.post('http://localhost:8000/cart/carts/', {carts});
  }

  getCartById(id: any) {
    return this.http.get('http://localhost:8000/cart/carts/'+id+'/');
  }

  updateCart(cart:Cart, id:any) {
    return this.http.put('http://localhost:8000/cart/carts/'+id+'/', cart);
  }

  deleteCart(id: any) {
    return this.http.delete('http://localhost:8000/cart/carts/'+id+'/');
  }

}
