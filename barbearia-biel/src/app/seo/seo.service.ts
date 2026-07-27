import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Inject } from '@angular/core';
import { BUSINESS_CONFIG } from '../core/business.config';

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private meta: Meta,
    private title: Title,
    @Inject(DOCUMENT) private document: Document
  ) {}

  setDefaultMeta(): void {
    const b = BUSINESS_CONFIG;
    const pageTitle = `${b.name} | Barbearia Premium em Ovar, Portugal`;
    const description =
      'Barbearia Biel em Ovar — corte de cabelo masculino, barba e tratamentos capilares premium. Agende o seu horário online ou pelo WhatsApp.';

    this.title.setTitle(pageTitle);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'keywords',
      content:
        'barbearia Ovar, corte de cabelo Ovar, barba Ovar, Barbearia Biel, barbearia Portugal, cabelo masculino Ovar',
    });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'viewport', content: 'width=device-width, initial-scale=1' });

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: b.siteUrl });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: `${b.siteUrl}${b.ogImage}` });
    this.meta.updateTag({ property: 'og:locale', content: 'pt_PT' });
    this.meta.updateTag({ property: 'og:site_name', content: b.name });

    // Twitter Cards
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: `${b.siteUrl}${b.ogImage}` });

    this.injectJsonLd();
  }

  private injectJsonLd(): void {
    const b = BUSINESS_CONFIG;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      name: b.name,
      description:
        'Barbearia premium em Ovar, Portugal. Corte de cabelo masculino, barba e tratamentos capilares.',
      url: b.siteUrl,
      telephone: b.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: b.city,
        addressCountry: 'PT',
      },
      openingHours: [
        b.hours.weekdays,
        b.hours.saturday,
      ],
      image: `${b.siteUrl}${b.ogImage}`,
      priceRange: '€€',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Cash, Credit Card',
    };

    const existing = this.document.getElementById('json-ld-schema');
    if (existing) existing.remove();

    const script = this.document.createElement('script');
    script.id = 'json-ld-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema, null, 2);
    this.document.head.appendChild(script);
  }
}
