import { Component } from '@angular/core';
import { Orders } from '../../service/orders';

@Component({
  selector: 'app-myorders',
  standalone: false,
  templateUrl: './myorders.html',
  styleUrl: './myorders.css'
})
export class Myorders {
 constructor(private order:Orders){}
 products:any;user:any;username:any;
 ngOnInit(){
  this.user=localStorage.getItem("user");
  this.user=JSON.parse(this.user);
  this.username=this.user.username;

  this.order.getOrderByUsername(this.username).subscribe((data)=>{
    this.products=data;
    console.log("myorder:",this.products);
  })
 }

}
