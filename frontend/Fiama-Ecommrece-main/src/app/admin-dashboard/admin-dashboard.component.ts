import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/Product.model';
import { CartService } from '../services/cart.service';
import { InvoiceService } from '../services/invoice.service';
import { Invoice } from '../models/Invoice.model';
import { Cart } from '../models/Cart.model';
import { map } from 'rxjs';
import { Client } from '../models/Client.model';
import { Carts } from '../models/Carts.model';
import { CategoryService } from '../services/category.service';
import { Category } from '../models/Category.model';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {

  products: Product[];
  product: Product = new Product();
  showAddForm = false;
  categories: string[] = [];
  cate: string = "";
  updating = false;
  inProduct = true;
  inInvoice = false;
  inCart = false;
  username: string;

  constructor(private productService: ProductService, private cartService:CartService, private invoiceService: InvoiceService, private categoryService: CategoryService) {

  }

  ngOnInit() {
    this.getProducts();
    this.getAllCategories();
    //this.getCartItems();
    this.getInvoices();
    this.getClients();
    this.getCategories();
  }

  getProducts() {
    this.productService.getProducts().subscribe((data: Product[]) => {
      this.products=data;
    })
  }

  invoices: Invoice[];

  getInvoices() {
    this.invoiceService.getInvoices().subscribe((data: Invoice[]) => {
      this.invoices = data;
    })
  }

  carts: Cart[];
  getCartItems(username: string) {
    this.username = username;
    this.cartService.getCarts().subscribe((data: Carts[]) => {

      
      for(let i=0;i<data.length;i++) {
        if(data[i].client.username == username) {
          this.carts = data[i].items;
        }
      }
    })
  }

  deleteProduct(id:number) {
    this.productService.deleteProduct(id).subscribe( data => {
      this.getProducts();
    })
  }

  onAddProductClick() {
    this.showAddForm = !this.showAddForm ;
    this.product = new Product();
    this.updating = false;
  }

  addProduct() {
    this.product.categories = [];
    this.product.photo = null;
    this.product.delai = "2023-06-07";
    //this.product.categories.push(this.cate);
    this.productService.addProduct(this.product).subscribe(data => {
      this.showAddForm = false;
      this.getProducts();
    })
  }

  getAllCategories() {
    this.productService.getCategories().subscribe((data: any) => {
      this.categories = [];
      for(let i =0;i< data.length; i++) {
        this.categories.push(data[i].name)
      }
      console.log(this.categories);
      
    })
  }

  onClickUpdateProduct(id: number) {
    
    this.productService.getProduct(id).subscribe((data: Product) => {
      this.product = data;
      this.showAddForm = true;
      this.updating = true;
    })
  }

  updateProduct() {
    //this.product.categories = [];
    //this.product.categories.push(this.cate);
    this.productService.updateProduct(this.product.id, this.product).subscribe(data => {
      this.showAddForm = false;
      this.updating = false;
      this.getProducts();
    })
  }

  clickInProduct() {
    this.inProduct = true;
    this.inInvoice = false;
    this.inCart = false;
    this.inClient = false
    this.inCategory = false;
  }

  clickInCart(username: string) {
    this.username = username
    this.inProduct = false;
    this.inInvoice = false;
    this.inClient = false;
    this.inCart = true;
    this.inCategory = false;
    this.getCartItems(username);
  }

  clickInInvoice() {
    this.inProduct = false;
    this.inInvoice = true;
    this.inCart = false;
    this.inClient = false;
    this.inCategory = false;
  }
  inCategory = false;
  clickInCategory() {
    this.inProduct = false;
    this.inInvoice = false;
    this.inCart = false;
    this.inClient = false;
    this.inCategory = true
  }

  deleteCart(id: number) {
    this.cartService.deleteCartItem(id).subscribe(data => {
      this.getCartItems(this.username);
    })
  }

  deleteInvoice(id: number) {
    this.invoiceService.deleteInvoiceById(id).subscribe( data => {
      this.getInvoices();
    })
  }
  inClient = false;
  clickInClient() {
    this.inProduct = false;
    this.inInvoice = false;
    this.inCart = false;
    this.inClient = true;
  }

  clients: Client[];

  getClients() {
    this.cartService.getCarts().subscribe((data: Carts[]) => {
      this.clients = [];
      data.forEach((items:Carts) => {
        this.clients.push(items.client);
      })
      console.log('nnnn',this.clients);
      
    })
  }

  cats: Category[];

  getCategories() {
    this.categoryService.getCategories().subscribe((data: Category[]) => {
      this.cats = data;
    })
  }

  deleteCategory(id: number) {
    this.categoryService.deleteCatyegory(id).subscribe( data => {
      this.getCategories();
    })
  }

  cartItem: Cart = new Cart();

  updateCart(id: number) {
    this.showAddForm = true;
    this.cartService.getCartItemById(id).subscribe((data: Cart) => {
      this.cartItem = data;
    })
  }

  submitCartUpdate(id: number) {
    this.cartService.updateCartItem(this.cartItem, id).subscribe(data => {
      this.getCartItems(this.username);
      this.showAddForm = false;
    });
  }

  productId: number;

  onProductChange(event: any) {
    console.log('EVENT', event);
    
    this.productService.getProduct(this.productId).subscribe((data: Product) => {
      this.cartItem.product = data;
    })
  }
  category: Category = new Category();
  onAddCategory() {
    this.showAddForm = true;
  }

}
