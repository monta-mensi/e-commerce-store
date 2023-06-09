import { Component } from '@angular/core';
import { Cart } from 'src/app/models/Cart.model';
import { Invoice } from 'src/app/models/Invoice.model';
import { CartService } from 'src/app/services/cart.service';
import { InvoiceService } from 'src/app/services/invoice.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {

  // selects= [
  //   {value: 'Australia', viewValue: 'Australia'},
  //   {value: 'Canada', viewValue: 'Canada'},
  //   {value: 'China', viewValue: 'China'},
  //   {value: 'Morocco', viewValue: 'Morocco'},
  //   {value: 'Saudi Arabia', viewValue: 'Saudi Arabia'},
  //   {value: 'United Kingdom (UK)', viewValue: 'United Kingdom (UK)'},
  //   {value: 'United States (US)', viewValue: 'United States (US)'},
  // ];

  cartItems: Cart[];
  invoices: Invoice[];
  totals = {
    cartSubtotal: 0,
    shippingAndHanding: 0,
    vat: 0,
    orderTotals: 0
  }
  constructor(private cartService: CartService, private incoiceService: InvoiceService) {

  }

  ngOnInit() {
    this.getCartItems();
  }

  getCartItems() {
    this.cartService.getCartItems().subscribe((data: Cart[]) => {
      this.cartItems = data;

      for(let i=0; i<this.cartItems.length; i++ ) {
        setTimeout(() => {
          var invoice: Invoice = new Invoice();
        invoice.product = this.cartItems[i].product.id;
        invoice.quantity = this.cartItems[i].quantity;
        invoice.prix_unitaire = this.cartItems[i].product.prix_unitaire;
        invoice.total = this.cartItems[i].product.prix_unitaire * this.cartItems[i].quantity;
        invoice.delivery_cost = 10;
        invoice.remise = this.cartItems[i].product.remise;
        invoice.total_amount = invoice.total - invoice.remise + invoice.delivery_cost;
        this.incoiceService.addInvoice(invoice).subscribe();
        },1000)
        
      }
      setTimeout(() => {
        this.incoiceService.getInvoices().subscribe((data: Invoice[]) => {
          this.invoices = data;
          this.calculateCardTotals();
        })
      },2000)
    });
  }

  calculateCardTotals() {
    this.totals = {
      cartSubtotal: 0,
      shippingAndHanding: 0,
      vat: 0,
      orderTotals: 0
    };
    for(let i=0;i<this.cartItems.length;i++) {
      this.totals.cartSubtotal = this.totals.cartSubtotal + this.cartItems[i].quantity * this.cartItems[i].product.prix_unitaire;
    }
    this.totals.shippingAndHanding = 10;
    this.totals.orderTotals = this.totals.cartSubtotal + this.totals.shippingAndHanding;
  }
}
