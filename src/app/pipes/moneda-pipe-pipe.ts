import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'monedaPipe'
})
export class MonedaPipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
