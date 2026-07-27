# Imagens a inserir

## hero-bg.jpg (obrigatória)
- Imagem de fundo da secção Hero
- Sugestão: foto do interior da barbearia, cadeira de barbeiro, ou corte em andamento
- Formato recomendado: WebP (hero-bg.webp) — mínimo 1920×1080px
- Renomear referência em `hero.scss` → `.hero-bg { background: url('/assets/images/hero-bg.webp') ... }`

## about-photo.jpg
- Foto do espaço ou do barbeiro a trabalhar
- Formato: WebP, ~800×1000px (retrato/vertical)
- Usar em `about.html` substituindo o `.about-image-placeholder`

## gallery-1.webp até gallery-9.webp (ou mais)
- Fotos de cortes realizados, ambiente, detalhes
- Mínimo 9 fotos, formato WebP
- Substituir os `.gallery-img-placeholder` em `gallery.html`

## og-image.jpg
- Imagem para Open Graph (partilha em redes sociais)
- Dimensão ideal: 1200×630px
- Referenciada em `business.config.ts` → `ogImage: '/assets/images/og-image.jpg'`

## logo.svg (opcional)
- Logo oficial da barbearia (quando disponível)
- Substituir o texto estilizado no header pelo `<img src="/assets/images/logo.svg" alt="Barbearia Biel">`
