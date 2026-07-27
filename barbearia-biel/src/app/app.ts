import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './layout/header/header';
import { HeroComponent } from './features/hero/hero';
import { AboutComponent } from './features/about/about';
import { ServicesComponent } from './features/services/services';
import { GalleryComponent } from './features/gallery/gallery';
import { TestimonialsComponent } from './features/testimonials/testimonials';
import { BookingComponent } from './features/booking/booking';
import { LocationComponent } from './features/location/location';
import { FooterComponent } from './features/footer/footer';
import { SeoService } from './seo/seo.service';
import { ScrollRevealService } from './core/services/scroll-reveal.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    GalleryComponent,
    TestimonialsComponent,
    BookingComponent,
    LocationComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  constructor(
    private seo: SeoService,
    private scrollReveal: ScrollRevealService
  ) {}

  ngOnInit(): void {
    this.seo.setDefaultMeta();
    // Delay to ensure DOM is rendered
    setTimeout(() => this.scrollReveal.init(), 100);
  }
}
