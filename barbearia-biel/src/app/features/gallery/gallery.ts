import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface GalleryItem {
  alt: string;
  size: 'normal' | 'tall' | 'wide';
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class GalleryComponent {
  // [SUBSTITUIR PELAS IMAGENS REAIS — mínimo 6-9 fotos de alta qualidade]
  items: GalleryItem[] = [
    { alt: '[FOTO: Corte de cabelo em andamento — substituir por foto real]', size: 'tall' },
    { alt: '[FOTO: Resultado de barba aparada — substituir por foto real]', size: 'normal' },
    { alt: '[FOTO: Ambiente da barbearia — substituir por foto real]', size: 'normal' },
    { alt: '[FOTO: Detalhe das ferramentas — substituir por foto real]', size: 'wide' },
    { alt: '[FOTO: Corte clássico masculino — substituir por foto real]', size: 'normal' },
    { alt: '[FOTO: Produto premium utilizado — substituir por foto real]', size: 'normal' },
    { alt: '[FOTO: Vista do espaço interior — substituir por foto real]', size: 'normal' },
    { alt: '[FOTO: Corte finalizado e styling — substituir por foto real]', size: 'tall' },
    { alt: '[FOTO: Detalhe do corte de barba — substituir por foto real]', size: 'normal' },
  ];
}
