import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Carts {
  cart:any[]=[

  ]
  addtocart(pobj:any){
    this.cart.push(pobj);
    return "Add to Cart"
  }
  getcartlength(){
    return this.cart.length;

  }
  getcarditems(){
    return of(this.cart)
  }
   deleteproduct(pid:any){
    const index=this.cart.findIndex((e)=>e.productId==pid)
    if(index!=-1){
      this.cart.splice(index,1);
      return "deleted product"
    }
    else{
      return "something went wrong"
    }
  }
  addtowishlist(product:any){
    this.cart.push(product);
  }
  getwishlist(){
    return this.cart;
  }
}
