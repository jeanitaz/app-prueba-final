import { Component } from '@angular/core';
import { Libros } from '../../servicies/libros';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-libros',
  imports: [RouterLink],
  templateUrl: './lista-libros.html',
  styleUrl: './lista-libros.css'
})
export class ListaLibros {
  constructor(private servicioLibro: Libros){}
  libros: any[] = [];

  
    ngOnInit(){
      this.servicioLibro.getLibro().subscribe(data=>{
        this.libros=Object.keys(data).map(key =>({
          id: key, ...data[key]
        }));
      })
    }
}
