import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registro-libros',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './registro-libros.html',
  styleUrl: './registro-libros.css'
})
export class RegistroLibros {
enviado = false;
  private http = inject(HttpClient);
  fb = inject(FormBuilder);


  registroFrom:FormGroup=this.fb.group({
    titulo:['',Validators.required, Validators.minLength(3)],
    autor:['',[Validators.required, Validators.minLength(3)]],
    anio:['', Validators.required, Validators.max(1900)],
    precio:['', [Validators.required, Validators.min(0)]],
  })
  
  registrarLibro() {
    if (this.registroFrom.valid) {
      this.enviado = true;

      this.http.post(
        'https://app-fire-bf9d6-default-rtdb.firebaseio.com/libro.json',
        this.registroFrom.value
      ).subscribe({
        next: () => {
          alert('Registro exitoso ');
          this.registroFrom.reset();
        },
        error: (err) => {
          console.error('Error al registrar el usuario', err);
          alert('Ocurrió un error al registrar');
        }
      });

    } else {
      this.registroFrom.markAllAsTouched();
    }
  }

  camposSinLlenar = () => {
  return !this.enviado && Object.values(this.registroFrom.value).some(
    valor => String(valor).trim() !== ''
  );
};}

