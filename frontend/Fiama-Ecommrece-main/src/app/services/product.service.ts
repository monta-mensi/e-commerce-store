// product.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/Product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  apiUrl = 'http://localhost:8000/products/'; // your actual API URL here

  constructor(private http: HttpClient) { }

  getProduct(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}${id}`);
  }

  getProducts() {
    return this.http.get(`${this.apiUrl}`);
  }

  deleteProduct(id: number ) {
    return this.http.delete(`${this.apiUrl}` + id + '/');
  }

  updateProduct(id: number, product: Product) {
    return this.http.put(`${this.apiUrl}${id}` + '/', product);
  }

  addProduct(product: Product) {
    return this.http.post(`${this.apiUrl}`, product);
  }

  getCategories() {
    return this.http.get("http://localhost:8000/categories/");
  }
}
