import { Directive, ElementRef, OnInit, OnDestroy, Input, Renderer2, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollReveal]'
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input() animation: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade-in' | 'zoom-in' | 'flip-up' = 'fade-up';
  @Input() delay: number = 0;
  @Input() threshold: number = 0.15;
  @Input() once: boolean = true;

  private observer!: IntersectionObserver;
  private hasAnimated: boolean = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.renderer.addClass(this.el.nativeElement, 'scroll-reveal');
    this.renderer.addClass(this.el.nativeElement, `scroll-reveal-${this.animation}`);
    this.renderer.addClass(this.el.nativeElement, 'scroll-reveal-hidden');

    if (isPlatformBrowser(this.platformId)) {
      const options = {
        root: null,
        rootMargin: '0px',
        threshold: this.threshold
      };

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!this.hasAnimated || !this.once) {
              this.animateIn();
            }
          } else if (!this.once && this.hasAnimated) {
            this.animateOut();
          }
        });
      }, options);

      this.observer.observe(this.el.nativeElement);
    }
  }

  private animateIn(): void {
    setTimeout(() => {
      this.renderer.removeClass(this.el.nativeElement, 'scroll-reveal-hidden');
      this.renderer.addClass(this.el.nativeElement, 'scroll-reveal-visible');
      this.hasAnimated = true;
    }, this.delay);
  }

  private animateOut(): void {
    this.renderer.removeClass(this.el.nativeElement, 'scroll-reveal-visible');
    this.renderer.addClass(this.el.nativeElement, 'scroll-reveal-hidden');
    this.hasAnimated = false;
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
