import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mostrarPassword'
})
export class MostrarPasswordPipe implements PipeTransform {

  transform(value: string, mostrar: boolean = false): string {

    const longitud = value.length;
    const asteriscos = '*';

    if (mostrar) {
      return value;           
    } else {
      return asteriscos.repeat(longitud); 
    }

  }

}
