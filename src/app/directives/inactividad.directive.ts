import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appInactividad]'
})
export class InactividadDirective {

  @Input() cuentaAtras: number = 3000;

  private textoOriginal: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) { }

  @HostListener('click') onClick() {
    const boton = this.el.nativeElement;

    // Guardo el texto original del boton
    this.textoOriginal = boton.innerHTML;

    // Cambio el texto del boton
    this.renderer.setProperty(boton, 'innerHTML', 'Cargando...');
    this.renderer.setProperty(boton, 'disabled', true);

    // Temporizador que puedo variar mandando un valor desde el html
    setTimeout(() => {
      this.renderer.setProperty(boton, 'disabled', false);
      this.renderer.setProperty(boton, 'innerHTML', this.textoOriginal);
    }, this.cuentaAtras);
    
  }

}
