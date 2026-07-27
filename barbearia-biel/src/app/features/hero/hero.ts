import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  NgZone,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../core/business.config';
import { ScrollScrubService, TOTAL_FRAMES } from '../../core/services/scroll-scrub.service';

interface InfoItem {
  label: string;
  value: string;
}

// Text animation thresholds (0–1 scrub progress)
const TEXT_STEPS = {
  label:    { in: 0.02, out: 0.90 },
  title:    { in: 0.08, out: 0.90 },
  infoList: { in: 0.20, out: 0.90 },
  cta:      { in: 0.40, out: 0.90 },
};

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pinWrapper')  pinWrapper!: ElementRef<HTMLElement>;
  @ViewChild('stickyInner') stickyInner!: ElementRef<HTMLElement>;
  @ViewChild('scrubCanvas') scrubCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('overlay')     overlayEl!: ElementRef<HTMLDivElement>;

  business = BUSINESS_CONFIG;

  // Reactive visibility for each text layer (driven by scrub progress)
  showLabel    = signal(false);
  showTitle    = signal(false);
  showInfoList = signal(false);
  showCta      = signal(false);

  loading = signal(true);
  loadProgress = signal(0);

  infoItems: InfoItem[] = [
    { label: 'Arte & Precisão',    value: 'Cortes que expressam identidade' },
    { label: 'Tradição Moderna',   value: 'Técnicas clássicas, estética atual' },
    { label: 'Localização',        value: `${this.business.city}, ${this.business.country}` },
  ];

  private cleanup?: () => void;

  private framePaths: string[] = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
    const pad = String(i + 1).padStart(2, '0');
    return `/assets/frames/hero/frame-${pad}.jpg`;
  });

  constructor(
    private scrubService: ScrollScrubService,
    private ngZone: NgZone,
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initScrub();
  }

  private async initScrub(): Promise<void> {
    // Preload all frames with progress tracking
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
        canvas:      this.scrubCanvas.nativeElement,
        framePaths:  this.framePaths,
        scrubLength: 4,
        onProgress: (p) => this.onProgress(p),
      },
      frames
    );
  }

  private onProgress(p: number): void {
    this.showLabel.set(p >= TEXT_STEPS.label.in && p <= TEXT_STEPS.label.out);
    this.showTitle.set(p >= TEXT_STEPS.title.in && p <= TEXT_STEPS.title.out);
    this.showInfoList.set(p >= TEXT_STEPS.infoList.in && p <= TEXT_STEPS.infoList.out);
    this.showCta.set(p >= TEXT_STEPS.cta.in && p <= TEXT_STEPS.cta.out);
  }

  scrollToBooking(): void {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
