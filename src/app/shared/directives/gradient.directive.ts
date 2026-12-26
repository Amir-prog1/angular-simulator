import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnDestroy,
  Renderer2,
  inject,
} from '@angular/core';

export interface GradientConfiguration {
  delay?: number;
  colors?: string[];
  thickness?: number;
}

@Directive({
  selector: '[appGradient]',
  standalone: true,
})
export class GradientDirective implements OnDestroy {

  @Input() GradientConfiguration: GradientConfiguration = {};

  private elementRef: ElementRef<HTMLElement> = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);

  private timerId: ReturnType<typeof setTimeout> | null = null;

  private defaultDelay: number = 1000;
  private defaultColors: string[] = ['#ff0000', '#00ff00', '#0000ff'];
  private defaultThickness: number = 3;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.clearTimer();

    const delay: number = this.GradientConfiguration.delay ?? this.defaultDelay;

    this.timerId = setTimeout((): void => {
      const colors: string[] = this.GradientConfiguration.colors ?? this.defaultColors;
      const thickness: number = this.GradientConfiguration.thickness ?? this.defaultThickness;

      this.renderer.setStyle(
        this.elementRef.nativeElement,
        '--gradient-colors',
        colors.join(', '),
      );

      this.renderer.setStyle(
        this.elementRef.nativeElement,
        '--gradient-thickness',
        `${thickness}px`,
      );

      this.renderer.addClass(
        this.elementRef.nativeElement,
        'app-gradient-active',
      );

      this.timerId = null;
    }, delay);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.clearTimer();
    this.removeGradient();
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.removeGradient();
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private removeGradient(): void {
    this.renderer.removeClass(
      this.elementRef.nativeElement,
      'app-gradient-active',
    );

    this.renderer.removeStyle(this.elementRef.nativeElement, '--gradient-colors');
    this.renderer.removeStyle(this.elementRef.nativeElement, '--gradient-thickness');
  }

}