import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appRepetir]'
})
export class RepetirDirective {

  constructor(private templateRef: TemplateRef<any>, private viewContainer: ViewContainerRef) { }

  /* Seter que cuando yo recibo el parametro numero lo que hace es repetir tantas veces como yo le diga */
  @Input() set appRepetir(numero: number) {
    this.viewContainer.clear();
    for (let i = 0; i < numero; i++) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }

}
