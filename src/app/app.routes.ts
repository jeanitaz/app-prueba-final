import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './components/login/login';
import { RegistroUsuario } from './components/registro-usuario/registro-usuario';
import { RegistroLibros } from './components/registro-libros/registro-libros';
import { rgistroLibroGuard } from './guards/rgistro-libro-guard';

export const routes: Routes = [
    {path:"", component: Home},
    {path:"login", component: Login},
    {path:"registro-usuario", component: RegistroUsuario},
    {path:"registro-libros", component: RegistroLibros, canDeactivate:[rgistroLibroGuard]},
    {path:"lista", component: RegistroLibros, canActivate:[Auu]},
];
