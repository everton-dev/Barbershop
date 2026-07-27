import { Injectable, NgZone } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export interface ScrubConfig {
  /** The outer wrapper that gets pinned (full viewport height × scrubLength) */
  pinWrapper: HTMLElement;
  /** The sticky inner container rendered at 100svh */
  stickyEl: HTMLElement;
  /** Canvas element for frame rendering */
  canvas: HTMLCanvasElement;
  /** Frame image paths, length must equal TOTAL_FRAMES */
  framePaths: string[];
  /** Called when scrub progress changes [0..1] — use to drive text animations */
  onProgress?: (progress: number) => void;
  /** Sections of vertical scroll consumed: 1 = 100vh, 2 = 200vh, etc. Default 3 */
  scrubLength?: number;
}

export const TOTAL_FRAMES = 15;

@Injectable({ providedIn: 'root' })
export class ScrollScrubService {
  private instances: ScrollTrigger[] = [];

  constructor(private ngZone: NgZone) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /**
   * Preloads all frames into memory via Image() + Promise.all.
   * Returns the loaded HTMLImageElement array in order.
   */
  preload(paths: string[]): Promise<HTMLImageElement[]> {
    return Promise.all(
      paths.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => {
              // On error still resolve with broken img so we don't block the scrub
              console.warn(`[ScrollScrub] Could not load frame: ${src}`);
              resolve(img);
            };
            img.src = src;
          })
      )
    );
  }

  /**
   * Creates a GSAP ScrollTrigger pin + scrub for the given canvas section.
   * Returns a cleanup function — call it in ngOnDestroy to kill only this trigger.
   */
  create(config: ScrubConfig, frames: HTMLImageElement[]): () => void {
    const { pinWrapper, stickyEl, canvas, onProgress } = config;
    const scrubLength = config.scrubLength ?? 3;

    // Size the outer wrapper so it occupies `scrubLength` viewports of scrollable space
    pinWrapper.style.height = `${scrubLength * 100}vh`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};

    let currentFrame = -1;
    let rafId = 0;

    // CSS logical size (CSS pixels)
    let cssW = 0;
    let cssH = 0;

    const drawFrame = (index: number) => {
      const i = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
      if (i === currentFrame) return;
      currentFrame = i;

      const img = frames[i];
      if (!img?.complete || !img.naturalWidth) return;

      // Draw at physical pixel size (canvas.width/height are in physical pixels)
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      // Cover: scale uniformly so image fills canvas without letterboxing
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    // Resize canvas backing store to device pixel ratio; CSS size stays 100%/100%
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      cssW = rect.width;
      cssH = rect.height;
      // Physical pixel dimensions
      canvas.width  = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      // ctx transform is reset when canvas dimensions change — do NOT ctx.scale here
      if (currentFrame >= 0) {
        // Schedule redraw in next frame to avoid immediate double-draw on init
        requestAnimationFrame(() => drawFrame(currentFrame));
      }
    };

    let trigger!: ScrollTrigger;

    this.ngZone.runOutsideAngular(() => {
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas, { passive: true });

      // Draw frame 0 immediately (before pin starts)
      drawFrame(0);

      trigger = ScrollTrigger.create({
        trigger: pinWrapper,
        start: 'top top',
        end: 'bottom top',
        pin: stickyEl,
        pinSpacing: false,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const frameIndex = Math.round(progress * (TOTAL_FRAMES - 1));
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => drawFrame(frameIndex));
          if (onProgress) {
            this.ngZone.run(() => onProgress(progress));
          }
        },
      });

      this.instances.push(trigger);
    });

    return () => {
      trigger?.kill();
      window.removeEventListener('resize', resizeCanvas);
      const idx = this.instances.indexOf(trigger);
      if (idx !== -1) this.instances.splice(idx, 1);
    };
  }

  destroyAll(): void {
    this.instances.forEach((t) => t.kill());
    this.instances = [];
  }
}
