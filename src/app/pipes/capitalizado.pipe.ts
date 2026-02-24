import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalizado'
})
export class CapitalizadoPipe implements PipeTransform {

  transform(value: string, todas: boolean): string {
  
    const palabras = value.split(' ');

    if (todas) {
      // Si queremos todas las palabras transformadas:
      // Primera letra minúscula + resto de letras en mayúscula
      const palabrasTransformadas = palabras.map(palabra => {
        const primeraLetra = palabra.charAt(0).toLowerCase();
        const resto = palabra.slice(1).toUpperCase();
        return primeraLetra + resto;
      });

      // Unimos todas las palabras de nuevo en una sola cadena
      return palabrasTransformadas.join(' ');
    } else {
      // Si solo queremos capitalizar la primera palabra:
      const primeraPalabra = palabras[0];
      const primeraLetra = primeraPalabra.charAt(0).toUpperCase();
      const resto = primeraPalabra.slice(1).toLowerCase();
      palabras[0] = primeraLetra + resto;

      // El resto de palabras queda igual que estaba
      return palabras.join(' ');
    }
  }

}
