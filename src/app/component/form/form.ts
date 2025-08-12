import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form',
  standalone: false,
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {
 loginform:FormGroup=new FormGroup({});
 constructor(private r:FormBuilder,private router:Router){
  this.loginform=this.r.group({
    username:['',Validators.required],
    password:['',Validators.required]
  })
 }
 reqpwd:any; users:any=[]
 checklogin(){
  console.log(this.loginform.value)
  if(this.loginform.value.username=="admin" && this.loginform.value.password=="1234"){
    localStorage.setItem("admin",JSON.stringify(this.loginform.value))
     Swal.fire({
      title: "Good job!",
       text: "Login Successfully!",
       icon: "success"
      });
   this.router.navigateByUrl("/admin")
  
  }
  else{
     this.reqpwd=this.loginform.value.username.slice(0,3)+"123"
     if(this.loginform.value.password==this.reqpwd){
      localStorage.setItem("user",JSON.stringify(this.loginform.value))
       Swal.fire("Login Sucessfully")
     this.router.navigateByUrl("/user/home")
     }
}
 }
}