import { Component } from '@angular/core';
import { Items } from '../../service/items';
import { products } from '../../productmodel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {
    constructor(private service:Items,private r:Router){}
    products:any;
    data:any;
    searchnow(){
     this.service.searchbytype(this.data).subscribe((res)=>{
      this.products=res;
      console.log(this.products)
    })
  }
  
   
  }
  

