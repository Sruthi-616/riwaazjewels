import { Component } from '@angular/core';
import { Carts } from '../../service/carts';

@Component({
  selector: 'app-userdashboard',
  standalone: false,
  templateUrl: './userdashboard.html',
  styleUrl: './userdashboard.css'
})
export class Userdashboard {
 user:any;
  username:any;
  ngONInit(){
    if(localStorage.getItem("loggedin")!=null){
      this.user=localStorage.getItem("loggedin")
      this.user=JSON.parse(this.user)
      this.username=this.user.username;
    }
  }
  len:any;
  constructor(private s:Carts){}
  ngDoCheck(){
   this.len=this.s.getcartlength()
  }
}
