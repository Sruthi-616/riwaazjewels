import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './component/login/login';
import { Admindashboard } from './component/admindashboard/admindashboard';
import { Viewitems } from './component/viewitems/viewitems';
import { Additems } from './component/additems/additems';
import { Manageitems } from './component/manageitems/manageitems';
import { Vieworders } from './component/vieworders/vieworders';
import { Logout } from './component/logout/logout';
import { Form } from './component/form/form';
import { Userdashboard } from './components/userdashboard/userdashboard';
import { Search } from './components/search/search';
import { Userview } from './components/userview/userview';
import { Cart } from './components/cart/cart';
import { Wishlist } from './components/wishlist/wishlist';
import { Myorders } from './components/myorders/myorders';
import { Itemdetails } from './components/itemdetails/itemdetails';
import { Home } from './components/home/home';

const routes: Routes = [
  {path:"",component:Login},
  {path:'form',component:Form},
  {path:'admin',component:Admindashboard,
    children:[
      {path:'viewitems',component:Viewitems},
      {path:'additems',component:Additems},
      {path:'manageitems',component:Manageitems},
      {path:'vieworders',component:Vieworders},
      {path:'logout',component:Logout}
    ]
  },
  {path:'user',component:Userdashboard,
    children:[
      {path:'search',component:Search},
      {path:'userview',component:Userview},
      {path:'cart',component:Cart},
      {path:'wishlist',component:Wishlist},
      {path:'myorders',component:Myorders},
      {path:'details/:id',component:Itemdetails},
      {path:'home',component:Home}

    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
