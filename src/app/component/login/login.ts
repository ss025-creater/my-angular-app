import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({

selector:'app-login',

standalone:true,

imports:[FormsModule],

templateUrl:'./login.html',

styleUrl:'./login.scss'

})

export class LoginComponent{

username='';
password='';
showPassword=false;

constructor(private router:Router){}


/* toggle password */

togglePassword(){

this.showPassword=!this.showPassword;

}


/* login logic */

login(){

if(this.username === 'admin' && this.password === 'admin123'){

localStorage.setItem("isLoggedIn","true");

this.router.navigate(['/dashboard']);

}

else{

alert("Invalid Credentials");

}

}

}