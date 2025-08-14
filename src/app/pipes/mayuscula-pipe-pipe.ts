import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mayusculaPipe'
})
export class MayusculaPipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
