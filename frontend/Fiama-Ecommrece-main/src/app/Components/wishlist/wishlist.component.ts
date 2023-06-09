import { Component, OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss']
})
export class WishlistComponent implements OnInit {

  wishlist: any[] = [];

  constructor(private wishlistService: WishlistService, private cartService: CartService) { }

  ngOnInit(): void {
    this.getWishlistItems();
  }

  getWishlistItems(): void {
    // Replace this with the actual client id
    const clientId = 1;

    this.wishlistService.getWishlist(clientId).subscribe(
      (data: any[]) => {
        this.wishlist = data;
      },
      error => {
        console.log(error);
      }
    );
  }

  removeFromWishlist(itemId: number): void {
    this.wishlistService.removeFromWishlist(itemId).subscribe(
      response => {
        // Update the list after removal
        this.getWishlistItems();
      },
      error => {
        console.log(error);
      }
    );
  }

  addToCart(productId: number): void {
    // Note: CartService is expecting a string id. This might need to be corrected.
    this.cartService.addToCart(productId.toString()).subscribe(    
      response => {
        console.log(response);
      },
      error => {
        console.log(error);
      }
    );
  }
}
