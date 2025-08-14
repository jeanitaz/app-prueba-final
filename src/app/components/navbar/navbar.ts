import { Component } from '@angular/core';
import { Auutenticacion } from '../../servicies/auutenticacion';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
constructor(public authServicio: Auutenticacion, private router: Router) {}

  logout() {
    this.authServicio.logout();
    this.router.navigate(['/login']);
     localStorage.removeItem('user'); 
  }
}
