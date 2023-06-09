import { Component , OnInit } from '@angular/core';
import { Cart } from 'src/app/models/Cart.model';
import { Product } from 'src/app/models/Product.model';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  cartItems: Cart[];

  totals = {
    cartSubtotal: 0,
    shippingAndHanding: 0,
    vat: 0,
    orderTotals: 0
  }

  constructor(private cartService: CartService) {

  }

  ngOnInit(): void {
    this.getCart();
    window.onscroll = function() {myFunction()};

    const navbar = document.querySelector(".header-bottom-area");
    const brand = document.querySelector(".navbar-brand");
    const navjustify = document.querySelector(".navbar-collapse");

    function myFunction() {
      if (window.pageYOffset>=20) {
        navbar?.classList.add("sticky");
        brand?.classList.replace('d-none', 'd-block');
        navjustify?.classList.replace('justify-content-center', 'justify-content-end');
      } else {
        navbar?.classList.remove("sticky");
        brand?.classList.replace('d-block', 'd-none');
        navjustify?.classList.replace('justify-content-end', 'justify-content-center');
      }
    }
  }


  getCart() {
    this.cartService.getCartItems().subscribe((data: Cart[]) => {
      this.cartItems = data;
      this.calculateCardTotals();
    });
  }

  deleteCatItem(id: number) {
    this.cartService.deleteCartItem(id).subscribe(data => {
      this.getCart();
      this.calculateCardTotals();
    });
  }

  updateCart() {
    for(let i=0; i<this.cartItems.length;i++) {
      this.cartService.updateCartItem(this.cartItems[i], this.cartItems[i].id).subscribe();
    }

    setTimeout(() => {
      this.calculateCardTotals();
    }, 1000)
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
