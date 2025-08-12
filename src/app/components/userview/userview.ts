import { Component } from '@angular/core';
import { Items } from '../../service/items';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userview',
  standalone: false,
  templateUrl: './userview.html',
  styleUrl: './userview.css'
})
export class Userview {
  constructor(private service:Items,private r :Router){}
    myproducts:any;
    ngOnInit(){
    this.service.getProducts().subscribe((data)=>{
      this.myproducts=data;
      console.log(this.myproducts)
    })
    }
    opendetails(pid:any){
      console.log(pid)
      this.r.navigateByUrl(`/user/details/${pid}`)
    }
}
