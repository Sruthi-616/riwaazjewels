import { Component } from '@angular/core';
import { Orders } from '../../service/orders';

@Component({
  selector: 'app-vieworders',
  standalone: false,
  templateUrl: './vieworders.html',
  styleUrl: './vieworders.css'
})
export class Vieworders {
 constructor(private order:Orders){}
 products:any;
 ngOnInit(){
  this.order.getAllOrders().subscribe((data)=>{this.products=data})
  console.log("all orders:",this.products)
 }
}
