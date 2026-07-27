import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { BUSINESS_CONFIG } from '../../core/business.config';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class BookingComponent implements OnInit {
  business = BUSINESS_CONFIG;
  form!: FormGroup;
  submitted = false;
  submitStatus: 'idle' | 'success' | 'error' = 'idle';

  services = [
    'Corte de Cabelo',
    'Barba',
    'Combo Corte + Barba',
    'Sobrancelha',
    'Coloração',
    'Tratamento Capilar',
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+\d\s\-()]{7,}$/)]],
      email: ['', [Validators.email]],
      service: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      notes: [''],
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) return;

    // NOTA IMPORTANTE: Este formulário NÃO está conectado a nenhum backend real.
    // Para ativar o agendamento real, integrar com um sistema como:
    // - Calendly API
    // - Google Calendar API
    // - Backend próprio (ex: Node.js + Nodemailer ou Firebase Functions)
    // Por enquanto, exibe mensagem de sucesso simulada apenas para fins de demonstração.
    console.warn('[DEMO] Formulário de agendamento não conectado a backend. Dados:', this.form.value);
    this.submitStatus = 'success';
    this.form.reset();
    this.submitted = false;
  }

  getError(field: string): string {
    const c = this.form.get(field);
    if (!c || (!this.submitted && !c.touched)) return '';
    if (c.hasError('required')) return 'Campo obrigatório';
    if (c.hasError('minlength')) return 'Mínimo de 2 caracteres';
    if (c.hasError('email')) return 'E-mail inválido';
    if (c.hasError('pattern')) return 'Telefone inválido';
    return '';
  }
}
