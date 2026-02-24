import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appRol]'
})
export class RolDirective {

  private rolActual: string = '';
  private rolRequerido: string | string[] = '';

  constructor(
    private templateRef: TemplateRef<any>, 
    private viewContainer: ViewContainerRef
  ) { }

  @Input() set appRol(rol: string) {
    this.rolActual = rol;
    this.actualizarVista();
  }

  @Input() set appRolY(rol: string | string[]) {
    this.rolRequerido = rol;
    this.actualizarVista();
  }

  private actualizarVista() {
    this.viewContainer.clear();

    const esPermitido = Array.isArray(this.rolRequerido)
      ? this.rolRequerido.includes(this.rolActual)
      : this.rolActual === this.rolRequerido;

    if (esPermitido) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }

}
