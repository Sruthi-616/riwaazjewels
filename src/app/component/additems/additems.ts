import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Items } from '../../service/items';

@Component({
  selector: 'app-additems',
  standalone: false,
  templateUrl: './additems.html',
  styleUrl: './additems.css'
})
export class Additems {
productform:FormGroup=new FormGroup({})
constructor(private f:FormBuilder,private r:Items){
 this.productform=this.f.group({ 
  productName:['',Validators.required],
  productDescription:['',Validators.required],
  productCategory:['',Validators.required],
  productPrice:['',Validators.required],
  productImage:['',Validators.required]
 })
}
result:any;
submitproducts(){
  this.result=this.r.addproducts(this.productform.value)
  alert(this.result)
}
}
