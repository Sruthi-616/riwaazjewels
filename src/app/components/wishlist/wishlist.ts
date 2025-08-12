import { Component } from '@angular/core';
import { Carts } from '../../service/carts';

@Component({
  selector: 'app-wishlist',
  standalone: false,
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist {
 constructor(private s: Carts){}
 result:any;
 ngOnInit(){
  this.result=this.s.getwishlist();
 }
}
