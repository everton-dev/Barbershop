import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Testimonial {
  name: string;
  text: string;
  stars: number;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class TestimonialsComponent {
  // IMPORTANTE: Todos os depoimentos abaixo são EXEMPLOS/PLACEHOLDERS.
  // Substituir por depoimentos reais de clientes verificados.
  testimonials: Testimonial[] = [
    {
      name: '[Nome do Cliente A — substituir por nome real]',
      text: 'Depoimento de exemplo — substituir por depoimento real. "Excelente serviço! O Biel é um profissional de alto nível. Saí transformado. Recomendo a todos!"',
      stars: 5,
    },
    {
      name: '[Nome do Cliente B — substituir por nome real]',
      text: 'Depoimento de exemplo — substituir por depoimento real. "Ambiente incrível, atendimento personalizado e um resultado perfeito. A melhor barbearia de Ovar sem dúvida!"',
      stars: 5,
    },
    {
      name: '[Nome do Cliente C — substituir por nome real]',
      text: 'Depoimento de exemplo — substituir por depoimento real. "Sempre pontual, super profissional e com um toque artístico único. Já sou cliente fiel há muito tempo."',
      stars: 5,
    },
    {
      name: '[Nome do Cliente D — substituir por nome real]',
      text: 'Depoimento de exemplo — substituir por depoimento real. "A qualidade dos produtos utilizados é notável. A barba ficou impecável. Voltarei com certeza!"',
      stars: 5,
    },
  ];

  activeIndex = 0;

  prev(): void {
    this.activeIndex = (this.activeIndex - 1 + this.testimonials.length) % this.testimonials.length;
  }

  next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.testimonials.length;
  }

  goTo(index: number): void {
    this.activeIndex = index;
  }

  starsArray(n: number): number[] {
    return Array(n).fill(0);
  }
}
