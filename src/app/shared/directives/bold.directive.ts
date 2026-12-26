import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appBold]',
  standalone: true,
})
export class BoldDirective {

  @HostBinding('style.font-weight') fontWeight: string = 'normal';

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.fontWeight = 'bold';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.fontWeight = 'normal';
  }

}