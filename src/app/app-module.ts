import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './component/login/login';
import { Admindashboard } from './component/admindashboard/admindashboard';
import { Viewitems } from './component/viewitems/viewitems';
import { Additems } from './component/additems/additems';
import { Manageitems } from './component/manageitems/manageitems';
import { Vieworders } from './component/vieworders/vieworders';
import { Logout } from './component/logout/logout';
import { Userdashboard } from './components/userdashboard/userdashboard';
import { Search } from './components/search/search';
import { Userview } from './components/userview/userview';
import { Wishlist } from './components/wishlist/wishlist';
import { Cart } from './components/cart/cart';
import { Myorders } from './components/myorders/myorders';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Form } from './component/form/form';
import { Itemdetails } from './components/itemdetails/itemdetails';
import { Home } from './components/home/home';

@NgModule({
  declarations: [
    App,
    Login,
    Admindashboard,
    Viewitems,
    Additems,
    Manageitems,
    Vieworders,
    Logout,
    Userdashboard,
    Search,
    Userview,
    Wishlist,
    Cart,
    Myorders,
    Form,
    Itemdetails,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
