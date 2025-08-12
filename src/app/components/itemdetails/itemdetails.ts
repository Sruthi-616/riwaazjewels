import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Items } from '../../service/items';
import { Carts } from '../../service/carts';
import { Orders } from '../../service/orders';

@Component({
  selector: 'app-itemdetails',
  standalone: false,
  templateUrl: './itemdetails.html',
  styleUrl: './itemdetails.css'
})
export class Itemdetails {
  constructor(private r:ActivatedRoute,private service:Items,private cart :Carts,private order:Orders){}
  pid:any;obj:any;
  productobj:any;
  product:any;
  user:any;username:any;
   address:any;phone:any;
  ngOnInit(){
   this.user=localStorage.getItem('user');
   this.user=JSON.parse(this.user)
   this.username=this.user.username;
    this.pid=this.r.snapshot.paramMap.get("id");
    this.obj=this.service.getproductById(this.pid)
  }
   result:any;
   addnow(){
    this.result=this.cart.addtocart(this.obj);
    alert(this.result)
  }
  add(product:any){
    this.cart.addtowishlist(product);
    console.log(product)
    alert('added to wishlist!');
  }
  ordernow() {
    this.productobj = {
      productId: this.obj.productId,
      productName: this.obj.productName,
      productPrice: this.obj.productPrice,
      productImage: this.obj.productImage,
      orderedDate:new Date(),
      username: this.username,
      address: this.address,
      phone: this.phone

    }
   this.result =this.order.placeorder(this.productobj);
    console.log("my orders pushed:",this.order.order);
    alert(this.result);
  }
  selectedProduct={
          productId:"",
      productName: "",
      productPrice: "",
      productImage: "",
  };
  selectproduct(){
    this.selectedProduct=this.obj;
    console.log(this.selectedProduct)
  }
}
