import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../core/business.config';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './location.html',
  styleUrl: './location.scss',
})
export class LocationComponent {
  business = BUSINESS_CONFIG;

  hoursRows = [
    { days: 'Terça – Sexta', hours: this.business.hours.weekdays },
    { days: 'Sábado', hours: this.business.hours.saturday },
    { days: 'Domingo', hours: this.business.hours.sunday },
    // [CONFIRMAR HORÁRIOS REAIS COM O PROPRIETÁRIO]
  ];
}
