import { CanDeactivateFn } from '@angular/router';
import { RegistroLibros } from '../components/registro-libros/registro-libros';

export const rgistroLibroGuard: CanDeactivateFn<RegistroLibros> = (component, currentRoute, currentState, nextState) => {
  if(component.camposSinLlenar()){
    return confirm('Tienes datos sin llenar. ¿Seguro quieres abandonar el registro?');
  }
  return true;
};
