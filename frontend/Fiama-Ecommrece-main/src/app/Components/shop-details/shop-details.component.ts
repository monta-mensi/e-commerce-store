import { Component , OnInit } from '@angular/core';
import { SwiperOptions } from 'swiper';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router'; // Import Router from @angular/router
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../service/auth.service';
@Component({
  selector: 'app-shop-details',
  templateUrl: './shop-details.component.html',
  styleUrls: ['./shop-details.component.scss'],
  
})
export class ShopDetailsComponent implements OnInit{
  product: any;
  message:any;
  sameProduct: boolean = false;
  userCart: any;
  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,  // Inject CartService
    private authService: AuthService,  // Inject CartService
    private router: Router
    ) { }
  
  config: SwiperOptions = {
    direction: "vertical",
    slidesPerView:4
  };

  ngOnInit(): void {
     this.userCart = JSON.parse(localStorage.getItem('user-cart'));
    const productId = this.route.snapshot.paramMap.get('id');

    this.productService.getProduct(parseInt(productId)).subscribe(product => {
      this.product = product;
    });


    const Img1 = document.querySelector("#img1") as HTMLElement;
    const Img2 = document.querySelector("#img2") as HTMLElement;
    const Img3 = document.querySelector("#img3") as HTMLElement;
    const Img4 = document.querySelector("#img4") as HTMLElement;
    const Img5 = document.querySelector("#img5") as HTMLElement;
    const Img6 = document.querySelector("#img6") as HTMLElement;
    const Img7 = document.querySelector("#img7") as HTMLElement;
    const ImgL1 = document.querySelector("#imgl1") as HTMLElement;
    const ImgL2 = document.querySelector("#imgl2") as HTMLElement;
    const ImgL3 = document.querySelector("#imgl3") as HTMLElement;
    const ImgL4 = document.querySelector("#imgl4") as HTMLElement;
    const ImgL5 = document.querySelector("#imgl5") as HTMLElement;
    const ImgL6 = document.querySelector("#imgl6") as HTMLElement;
    const ImgL7 = document.querySelector("#imgl7") as HTMLElement;
    

    
    Img1.onclick = function(){
      ImgL1?.classList.add("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.remove("active","show");
    }

    Img2.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.add("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.remove("active","show");
    }

    Img3.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.add("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.remove("active","show");
    }

    Img4.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.add("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.remove("active","show");
    }

    Img5.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.add("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.remove("active","show");
    }
 
    Img6.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.add("active","show");
      ImgL7?.classList.remove("active","show");
    }

    Img7.onclick = function(){
      ImgL1?.classList.remove("active","show");
      ImgL2?.classList.remove("active","show");
      ImgL3?.classList.remove("active","show");
      ImgL4?.classList.remove("active","show");
      ImgL5?.classList.remove("active","show");
      ImgL6?.classList.remove("active","show");
      ImgL7?.classList.add("active","show");
    }

    
  }

  addToCart() {
    
    if(this.authService.getUser()==null){
      alert("you qre not connected, you will be redirected to the login page")
      this.router.navigate(['/login']); 

    }
    this.cartService.addToCart(this.product.id).subscribe(response => {
      // Handle response here
;      this.message='Product added to cart successfully'

    }, error => {
      // Handle error here
      console.log(error)

      this.message='Error adding product to cart'
    });
  }
  

}
