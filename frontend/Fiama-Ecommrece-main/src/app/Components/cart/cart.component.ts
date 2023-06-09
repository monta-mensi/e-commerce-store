import { Component , OnInit } from '@angular/core';
import { Cart } from 'src/app/models/Cart.model';
import { Carts } from 'src/app/models/Carts.model';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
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
    $(".cart-plus-minus").prepend('<div class="dec qtybutton">-</div>');
    $(".cart-plus-minus").append('<div class="inc qtybutton">+</div>');
    $(".qtybutton").on("click", function(){
      var $button = $(this);
      var oldValue:any = $button.parent().find("input").val();
      if ($button.text() == "+") {
          var newVal = parseFloat(oldValue) + 1;
      } 
      else {
          if (oldValue > 0) {
              var newVal = parseFloat(oldValue) - 1;
          } 
          else {
              newVal = 0;
          }
      }
      $button.parent().find("input").val(newVal);
    });
  }

  getCart() {
    this.cartService.getCarts().subscribe((data: Carts[]) => {
      var username = sessionStorage.getItem('username')
      for(let i=0; i<data.length; i++) {
        if(data[i].client.username == username) {
          this.cartItems = data[i].items;
        }
      }
      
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
