# Barbearia Biel — Landing Page

Landing page premium para a **Barbearia Biel**, localizada em **Ovar, Portugal**.

**Stack:** Angular 21 + Angular Material 21 | **Estilo:** Cinematográfico, premium, mobile-first

---

## Visão Geral

Site de apresentação e conversão para barbearia masculina. O objetivo é impressionar visualmente e converter visitantes em clientes via agendamento online ou WhatsApp.

**Funcionalidades implementadas:**
- Design cinematográfico com paleta preto/dourado/branco
- **Scroll scrubbing cinematográfico (Hero + Sobre)** — sequência de 15 frames controlada diretamente pela posição de scroll via GSAP ScrollTrigger; textos revelados em sequência sincronizada
- Animações scroll-reveal em todas as seções restantes
- 8 seções completas + header fixo responsivo + footer com redes sociais
- Formulário de agendamento (sem backend — ver secção Agendamento)
- SEO completo: meta tags, Open Graph, JSON-LD (Schema.org HairSalon), sitemap.xml, robots.txt
- Mobile-first, testado visualmente em 360px até 1440px+

---

## Estrutura de Pastas

```
src/app/
├── core/
│   ├── business.config.ts     ← CONFIG CENTRAL — alterar nome/dados aqui
│   └── services/
│       └── scroll-reveal.service.ts
├── shared/                    ← (reservado para componentes reutilizáveis futuros)
├── features/
│   ├── hero/                  ← Seção 1: Hero com parallax
│   ├── about/                 ← Seção 2: Sobre a Barbearia
│   ├── services/              ← Seção 3: Serviços & Preços
│   ├── gallery/               ← Seção 4: Galeria / Portfólio
│   ├── testimonials/          ← Seção 5: Depoimentos (carrossel)
│   ├── booking/               ← Seção 6: Agendamento (formulário)
│   ├── location/              ← Seção 7: Localização & Mapa
│   └── footer/                ← Footer + Redes Sociais (Seções 8 e 9)
├── layout/
│   └── header/                ← Header fixo com menu hambúrguer mobile
└── seo/
    └── seo.service.ts         ← Meta tags, Open Graph, JSON-LD
```

---

## Instalação e Execução

### Pré-requisitos
- Node.js 18+ e npm 9+
- Angular CLI 21: `npm install -g @angular/cli`

### Instalar dependências
```bash
npm install
```

### Servidor de desenvolvimento
```bash
ng serve
# Aceder em: http://localhost:4200
```

### Build de produção
```bash
ng build
# Output em: dist/barbearia-biel/
```

---

## Como Trocar o Nome "Barbearia Biel"

O nome da barbearia está centralizado em **`src/app/core/business.config.ts`**.

Para renomear o negócio, edite apenas este ficheiro:

```typescript
export const BUSINESS_CONFIG = {
  name: 'NOVO NOME DA BARBEARIA',  // alterar aqui
  tagline: 'Nova tagline',
  // ...
};
```

Nenhum outro ficheiro precisa de ser editado — todos os componentes leem deste config.

---

## Agendamento

O formulário de agendamento em `src/app/features/booking/` **não está conectado a nenhum backend**.

Quando submetido, exibe uma mensagem de sucesso simulada e faz log no console.

**Para ativar agendamento real**, integrar com um dos seguintes:
- [Calendly](https://calendly.com) — substituir o formulário pelo embed Calendly
- [Google Calendar API](https://developers.google.com/calendar) — backend Node.js
- [Firebase Functions](https://firebase.google.com) + Firestore — backend serverless
- WhatsApp Business — via número placeholder já configurado em `business.config.ts`

---

## SEO

### O que está implementado

| Funcionalidade | Estado |
|---|---|
| `<title>` e `<meta description>` | Implementado via `SeoService` |
| Open Graph (Facebook/LinkedIn) | Implementado |
| Twitter Cards | Implementado |
| JSON-LD Schema.org `HairSalon` | Implementado |
| `sitemap.xml` | `public/sitemap.xml` |
| `robots.txt` | `public/robots.txt` |
| SSR (Angular Universal) | Não implementado — ver nota |

### Nota sobre SSR
Uma SPA Angular sem SSR tem conteúdo gerado no cliente, o que pode limitar a indexação.
Para garantir indexação completa antes do lançamento:
- Implementar **Angular SSR**: `ng add @angular/ssr`
- Ou **prerendering estático**: `ng build --prerender`

---

## Placeholders a Substituir

Todos os placeholders estão marcados com `[MAIÚSCULAS]` no código.

| Dado | Ficheiro | Placeholder |
|---|---|---|
| Endereço | `business.config.ts` | `[INSERIR ENDEREÇO REAL]` |
| Telefone | `business.config.ts` | `[TELEFONE A CONFIRMAR]` |
| WhatsApp | `business.config.ts` | `[NÚMERO_A_CONFIRMAR]` |
| Email | `business.config.ts` | `[EMAIL A CONFIRMAR]` |
| Horários | `business.config.ts` | `[HORÁRIO A CONFIRMAR]` |
| Instagram | `business.config.ts` | `[HANDLE_A_CONFIRMAR]` |
| Facebook | `business.config.ts` | `[PAGE_A_CONFIRMAR]` |
| TikTok | `business.config.ts` | `[HANDLE_A_CONFIRMAR]` |
| Google Maps embed | `location.html` comentário | Substituir `div.map-placeholder` por `iframe` |
| Anos de experiência | `business.config.ts` | `[X+]` |
| Nº de clientes | `business.config.ts` | `[X.000+]` |
| Foto Hero background | `public/assets/images/` | `hero-bg.jpg` |
| Foto Sobre | `about.html` | Substituir `.about-image-placeholder` por `<img>` |
| Fotos Galeria | `gallery.html` | Substituir `.gallery-img-placeholder` (mín. 9) |
| Depoimentos | `testimonials.ts` | Substituir por depoimentos reais verificados |
| Preços serviços | `services.ts` | `[€XX]` em cada serviço |
| OG Image | `public/assets/images/` | `og-image.jpg` (1200x630px) |
| URL do site | `business.config.ts` | `https://www.barbeariabiel.pt` |

---

## Scroll Scrubbing — Hero e Sobre

### Como funciona
1. Cada secção (Hero, Sobre) tem um **wrapper externo** com altura `scrubLength × 100vh` que cria espaço scrollável.
2. O **inner sticky** fica fixo no viewport enquanto o utilizador percorre esse espaço.
3. A posição de scroll mapeia linealmente para um índice de frame (0–14 dos 15 frames).
4. Os frames são desenhados num **`<canvas>`** via `requestAnimationFrame` — troca instantânea, sem fade.
5. Os textos (label → título → info list → CTA) são revelados com `fade-in + slide-up` em thresholds de progresso específicos.

### Adicionar os vídeos reais
```bash
# 1. Instalar ffmpeg (se necessário)
winget install --id Gyan.FFmpeg   # Windows
brew install ffmpeg                # macOS

# 2. Colocar os vídeos
cp meu-video-hero.mp4  public/assets/videos/hero/source.mp4
cp meu-video-about.mp4 public/assets/videos/about/source.mp4

# 3. Extrair os frames
npm run extract-frames
```

### Estrutura dos assets
```
public/assets/
├── videos/
│   ├── hero/source.mp4      ← colar vídeo aqui
│   └── about/source.mp4     ← colar vídeo aqui
└── frames/
    ├── hero/frame-01.jpg … frame-15.jpg   ← gerados pelo script
    └── about/frame-01.jpg … frame-15.jpg  ← gerados pelo script
```

Enquanto os vídeos reais não são fornecidos, os frames placeholder SVG são exibidos automaticamente (claramente identificados como temporários).

### Escolha de biblioteca: GSAP ScrollTrigger
Optou-se por GSAP + ScrollTrigger (v3.15) em vez de implementação manual por:
- Maturidade: 8+ anos de uso em produção em sites de alto perfil
- Pin/scrub nativos sem código boilerplate de `scroll`/`touch` events
- Comportamento consistente em mobile (touch) e desktop (wheel) sem nenhuma configuração adicional
- Documentação extensa e comunidade activa

---

## Skills/MCPs/Plugins Utilizados

Nenhum MCP server ou plugin externo foi utilizado neste projeto.

Pacotes oficiais utilizados:
- `@angular/cli@21` — CLI oficial Angular
- `@angular/material@21` — UI library oficial (Material Design)
- `@angular/animations@21` — Animações Angular (dependência do Material)
- `gsap@3.15` — GreenSock Animation Platform (ScrollTrigger) — padrão de indústria para scroll cinematográfico
- Google Fonts (Playfair Display + Inter) — carregados via CDN no `index.html`

---

## Créditos

**Feito por [blacktechdigital](https://instagram.com/blacktechdigital)**
