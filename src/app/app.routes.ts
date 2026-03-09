import { Routes } from '@angular/router';
import { LoginComponent } from './component/login/login';
import { DashboardComponent } from './component/dashboard/dashboard';

export const routes: Routes = [

{
 path:'',
 component: LoginComponent
},

{
 path:'dashboard',
 component: DashboardComponent
}

];