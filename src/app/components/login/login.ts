import { Component } from '@angular/core';
import { Auutenticacion } from '../../servicies/auutenticacion';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  usuario = '';
  password = '';
  error = '';

  constructor(private authServicio: Auutenticacion, private router: Router) {}

  login() {
    this.authServicio.login(this.usuario, this.password).subscribe(exito => {
      if (exito) {
        localStorage.setItem('user', 'true');
        this.router.navigate(['/home']); 
      } else {
        this.error = 'Usuario o contraseña incorrectos';
      }
    });
  }
}
