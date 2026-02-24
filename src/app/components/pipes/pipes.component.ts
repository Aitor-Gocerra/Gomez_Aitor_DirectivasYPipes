import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrls: ['./pipes.component.css']
})
export class PipesComponent implements OnInit {

  autor: string = 'Aitor Gomez';
  genero: string = 'Masculino';
  estado: string = 'Inactivo';

  nombre: string = 'aItOr GomEZ cERRato';

  mensajes: number = 0;

  numero: number = 2547.025800;

  videoURL = 'https://www.youtube.com/embed/SGjOK6bp8M4?si=9redjiDWDj3WV3Ug';

  numeros: number[] = [0,1,2,3,4,5,6,7,8,9];

  fechaActual: Date = new Date();

  heroe: any = {
    nombre: 'Logan',
    clave: 'wolverine',
    edad: 500,
    direccion: {
      calle: 'El Arbusto Valiente',
      numero: 14
    }
  }

  promesa = new Promise<any>((resolve) => { // Aqui ya empieza a ejecutarse (eager) ansoisa
    setTimeout(() => {
      resolve(this.heroe)
    }, 3000)
  }); //Un promesa no se puede cancelar

  observable = new Observable<any>((observer) => { //Es lazy (perezosa), no se ejecuta hasta que alguien se subscribe
    setTimeout(() => {
      observer.next(this.heroe)
    }, 3000)
  }); //Un observable se puede cancelar (unsubscribe())

  clave: string = '123456789';
  mostrar: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  mensajeGenero = {
    Masculino: 'Bienvenido',
    Femenino: 'Bienvenida',
    other: 'Bienvenide'
  }

  mensajeEstado = {
    Activo: 'Activo',
    Inactivo: 'Inactivo',
    Pendiente: 'Pendiente',
    /* other: 'Estado desconocido' */
  }

  mensajePlural = {
    '=0': 'No hay mensajes',
    '=1': 'Hay un mensaje',
    other: 'Hay # mensajes'
  }

}
