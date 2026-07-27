import { Injectable, NgZone, OnDestroy } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollRevealService implements OnDestroy {
  private observer: IntersectionObserver | null = null;

  constructor(private ngZone: NgZone) {}

  init(): void {
    if (typeof window === 'undefined') return;

    this.ngZone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              this.observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      document.querySelectorAll('.reveal').forEach((el) => {
        this.observer!.observe(el);
      });
    });
  }

  observe(el: Element): void {
    this.observer?.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
