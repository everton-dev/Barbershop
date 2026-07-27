import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_CONFIG } from '../../core/business.config';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  business = BUSINESS_CONFIG;
  scrolled = false;
  menuOpen = signal(false);

  navLinks = [
    { label: 'Sobre', anchor: '#about' },
    { label: 'Serviços', anchor: '#services' },
    { label: 'Galeria', anchor: '#gallery' },
    { label: 'Depoimentos', anchor: '#testimonials' },
    { label: 'Localização', anchor: '#location' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 60;
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollTo(anchor: string): void {
    this.closeMenu();
    const el = document.querySelector(anchor);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
