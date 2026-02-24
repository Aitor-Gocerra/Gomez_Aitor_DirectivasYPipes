import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  @Input('appHighlight') highlightColor: string = '';

  constructor(
    private ElementRef: ElementRef,
    private Renderer2: Renderer2,
  ) {}

  private setBackGroundColor(color: string | null) {
    this.Renderer2.setStyle(
      this.ElementRef.nativeElement,
      'background-color',
      color,
    );
  }

  @HostListener('mouseenter') onMouseEnter() {
    const colorToApply = this.highlightColor || 'yellow';
    this.setBackGroundColor(colorToApply);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setBackGroundColor(null);
  }
}
