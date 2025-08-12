import { Component } from '@angular/core';
import { Carts } from '../../service/carts';
import { ActivatedRoute } from '@angular/router';
import { Orders } from '../../service/orders';
import { Items } from '../../service/items';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
 constructor(private service:Carts,private bs:ActivatedRoute,private r:Orders,private s:Items){}
 cardproducts:any[]=[];
   productobj: any;pid:any;obj:any;user:any;username:any;
 ngOnInit(){
  this.service.getcarditems().subscribe((data)=>
  {this.cardproducts=data});
  console.log(this.cardproducts)
    // this.pid=this.bs.snapshot.paramMap.get("id");
    // console.log("coming from details"+this.pid)
    // this.obj=this.s.getproductById(this.pid)
   
    //   this.user=localStorage.getItem("user");
    //   this.user=JSON.parse(this.user);
    //   this.username=this.user.username;
    //   console.log(this.username);
 }
   result:any;
    delete(pid:any){
      this.result=this.service.deleteproduct(pid);
      alert(this.result);
    }

  addnow(){
    this.result=this.service.addtocart(this.obj)
    alert(this.result)
  }
  
  
}


