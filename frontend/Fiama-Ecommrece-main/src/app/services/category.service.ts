import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Category } from '../models/Category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  getCategories() {
    return this.http.get("http://localhost:8000/categories/");
  }

  createCategory(category: Category) {
    return this.http.post("http://localhost:8000/categories/", category);
  }

  getCategoryById(id: number) {
    return this.http.get("http://localhost:8000/categories/" + id + "/");
  }

  updateCategory(id: number, category: Category) {
    return this.http.put("http://localhost:8000/categories/"+ id + "/", category);
  }

  deleteCatyegory(id: number) {
    return this.http.delete("http://localhost:8000/categories/"+ id + "/");
  }
}
