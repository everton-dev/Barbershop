import {
  Component,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  NgZone,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../core/business.config';
import { ScrollScrubService, TOTAL_FRAMES } from '../../core/services/scroll-scrub.service';

// Text reveal thresholds for the About scrub sequence
const TEXT_STEPS = {
  label:    { in: 0.03 },
  title:    { in: 0.10 },
  body:     { in: 0.22 },
  stats:    { in: 0.45 },
};

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('aboutPinWrapper')  pinWrapper!: ElementRef<HTMLElement>;
  @ViewChild('aboutStickyInner') stickyInner!: ElementRef<HTMLElement>;
  @ViewChild('aboutCanvas')      canvas!: ElementRef<HTMLCanvasElement>;

  business = BUSINESS_CONFIG;

  showLabel = signal(false);
  showTitle = signal(false);
  showBody  = signal(false);
  showStats = signal(false);

  loading = signal(true);
  loadProgress = signal(0);

  stats = [
    { value: this.business.yearsExperience, label: 'Anos de Experiência' },
    { value: this.business.clientsServed,   label: 'Clientes Satisfeitos' },
    { value: this.business.productsUsed,    label: 'Produtos Premium' },
  ];

  private cleanup?: () => void;

  private framePaths: string[] = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
    const pad = String(i + 1).padStart(2, '0');
    return `/assets/frames/about/frame-${pad}.jpg`;
  });

  constructor(
    private scrubService: ScrollScrubService,
    private ngZone: NgZone,
  ) {}

  ngAfterViewInit(): void {
    this.initScrub();
  }

  private async initScrub(): Promise<void> {
    let loaded = 0;
    const frames = await Promise.all(
      this.framePaths.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => {
              loaded++;
              this.ngZone.run(() => this.loadProgress.set(Math.round((loaded / TOTAL_FRAMES) * 100)));
              resolve(img);
            };
            img.src = src;
          })
      )
    );

    this.ngZone.run(() => this.loading.set(false));

    this.cleanup = this.scrubService.create(
      {
        pinWrapper:  this.pinWrapper.nativeElement,
        stickyEl:    this.stickyInner.nativeElement,
        canvas:      this.canvas.nativeElement,
        framePaths:  this.framePaths,
        scrubLength: 3.5,
        onProgress: (p) => this.onProgress(p),
      },
      frames
    );
  }

  private onProgress(p: number): void {
    this.showLabel.set(p >= TEXT_STEPS.label.in);
    this.showTitle.set(p >= TEXT_STEPS.title.in);
    this.showBody.set(p  >= TEXT_STEPS.body.in);
    this.showStats.set(p >= TEXT_STEPS.stats.in);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
