import { Component } from '@angular/core';
import { Items } from '../../service/items';

@Component({
  selector: 'app-viewitems',
  standalone: false,
  templateUrl: './viewitems.html',
  styleUrl: './viewitems.css'
})
export class Viewitems {
  constructor(private service:Items){}
  myproducts:any;
  ngOnInit(){
  this.service.getProducts().subscribe((data)=>{
    this.myproducts=data;
    console.log(this.myproducts)
  })
  }
}
