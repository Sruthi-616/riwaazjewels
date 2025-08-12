import { Component } from '@angular/core';
import { Items } from '../../service/items';

@Component({
  selector: 'app-manageitems',
  standalone: false,
  templateUrl: './manageitems.html',
  styleUrl: './manageitems.css'
})
export class Manageitems {
  constructor(private service:Items){}
   myproducts:any;
   ngOnInit(){
   this.service.getProducts().subscribe((data)=>{
     this.myproducts=data;
     console.log(this.myproducts)
   })
   }
   result:any;
   delete(pid:any){
    this.result=this.service.deleteproduct(pid);
    alert(this.result)
   }
   updateobj:any;
   updatecontent(content:any){
     this.updateobj=content;
     console.log(this.updateobj);
   }
      updatenow(){
        this.result=  this.service.updateproduct(this.updateobj);
        alert(this.result);
        }
}
