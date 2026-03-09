import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class DashboardComponent implements OnInit {

  constructor(private router: Router) {}

  ngOnInit() {
    const logged = localStorage.getItem('isLoggedIn');
    if (!logged) {
      this.router.navigate(['']);
    }
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['']);
  }
}
