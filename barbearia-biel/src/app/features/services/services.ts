import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ServiceItem {
  icon: string;
  name: string;
  description: string;
  price: string;
  highlight?: boolean;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  services: ServiceItem[] = [
    {
      icon: '✂',
      name: 'Corte de Cabelo',
      description: 'Corte personalizado com lavagem, finalização e styling profissional.',
      price: '[€XX]',
    },
    {
      icon: '🪒',
      name: 'Barba',
      description: 'Aparo e modelação de barba com navalha, toalha quente e produtos premium.',
      price: '[€XX]',
    },
    {
      icon: '✨',
      name: 'Combo Corte + Barba',
      description: 'O pacote completo: corte profissional e tratamento de barba numa só sessão.',
      price: '[€XX]',
      highlight: true,
    },
    {
      icon: '👁',
      name: 'Sobrancelha',
      description: 'Design e aparo de sobrancelha para um acabamento impecável.',
      price: '[€XX]',
    },
    {
      icon: '🎨',
      name: 'Coloração',
      description: 'Coloração capilar com produtos de alta qualidade e resultado duradouro.',
      price: '[€XX]',
    },
    {
      icon: '💆',
      name: 'Tratamento Capilar',
      description: 'Hidratação e nutrição profunda para cabelos secos, danificados ou com queda.',
      price: '[€XX]',
    },
  ];

  scrollToBooking(): void {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  }
}
