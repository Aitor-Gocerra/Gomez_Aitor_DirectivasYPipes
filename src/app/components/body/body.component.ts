import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class BodyComponent implements OnInit {
  
  frase: any = {
    mensaje: "Un gran poder conlleva una gran responsabilidad",
    autor: "Ben Parker"
  }

  mostrar: boolean = true;

  personajes: string [] = ["Spiderman", "Venom", "Dr Octopus"];

  resultado: string[] = [];
  buscado: boolean = false;

  pulsado = true;
  textColor = 'black';
  fontSize = 12;

  numeros: number[] = [1,2,3,4,5,6,7,8,9,10];

  userRol: string = 'admin';

  constructor() { }

  ngOnInit(): void {
  }

  getNumeroPares(): number[] {
    return this.numeros.filter(numero => numero % 2 === 0);
  }

  buscar(termino: string) {
    this.buscado = true;
    this.resultado = this.personajes.filter(personaje => personaje.toLowerCase().includes(termino.toLowerCase().trim()));
  }

  cambiarVisualizado() {
    this.pulsado = !this.pulsado;

    if (this.pulsado) {
      this.textColor = 'white';
      this.fontSize = 12;
    } else {
      this.textColor = 'black';
      this.fontSize = 24 ;
    }

  }

}
