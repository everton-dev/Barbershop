# DECISIONS.md — Decisões de Design e Suposições

Registo de todas as suposições e decisões tomadas durante o desenvolvimento, conforme guard rails definidos no prompt inicial.

---

## 1. Tipografia

**Decisão:** Playfair Display (títulos/display) + Inter (corpo/UI)

**Motivo:** O prompt sugeria opções como Playfair Display, Cormorant ou Bodoni Moda para display, e Inter, Manrope ou Poppins para corpo. Foi escolhida a combinação Playfair + Inter por:
- Excelente legibilidade em ambos os tamanhos
- Contraste visual forte entre serifada e sans-serif
- Alta compatibilidade cross-browser
- Disponível gratuitamente no Google Fonts

---

## 2. Imagem de fundo do Hero

**Decisão:** A secção Hero usa CSS `background-image` apontando para `/assets/images/hero-bg.jpg` como placeholder.

**Motivo:** O cliente não forneceu imagens reais. O fundo tem fallback para cor sólida (#1a1008) caso a imagem não exista. Instruções para substituição em `public/assets/images/PLACEHOLDER_INSTRUCTIONS.md`.

---

## 3. Formulário de agendamento sem backend

**Decisão:** O formulário simula sucesso mas não envia dados a nenhum servidor.

**Motivo:** Nenhum sistema de agendamento foi especificado. O prompt instrui explicitamente a deixar explícito no README se não estiver conectado a backend real. O formulário está preparado para integração futura.

---

## 4. Depoimentos como placeholders

**Decisão:** Quatro depoimentos de exemplo, claramente marcados como "[Depoimento de exemplo — substituir por depoimento real]".

**Motivo:** O prompt proíbe explicitamente inventar depoimentos reais. Todos os nomes e textos são ficcionais e identificados como placeholder.

---

## 5. Dados estatísticos (anos, clientes)

**Decisão:** Placeholders `[X+]` e `[X.000+]` em vez de números inventados.

**Motivo:** Sem dados reais fornecidos pelo cliente, qualquer número seria uma invenção. Os guard rails proíbem dados fictícios apresentados como reais.

---

## 6. Google Maps

**Decisão:** Bloco placeholder no lugar do mapa; comentário no HTML explica como substituir pelo iframe real.

**Motivo:** Sem coordenadas reais ou endereço confirmado, não é possível gerar um embed legítimo. O guard rail proíbe links fictícios.

---

## 7. Redes sociais

**Decisão:** Links com placeholders explícitos (ex: `https://instagram.com/[HANDLE_A_CONFIRMAR]`).

**Motivo:** Sem handles reais fornecidos. O guard rail proíbe links de redes sociais fictícios.

---

## 8. SSR não implementado

**Decisão:** A aplicação é uma SPA Angular sem Angular Universal/SSR.

**Motivo:** Implementar SSR adiciona complexidade de setup significativa e potencialmente servidor. Esta decisão foi documentada no README com instrução clara sobre como ativar SSR (`ng add @angular/ssr`) antes do lançamento.

---

## 9. Estrutura de componentes: standalone (sem NgModules)

**Decisão:** Todos os componentes usam `standalone: true` (padrão Angular 17+).

**Motivo:** É o padrão recomendado no Angular 21. Reduz boilerplate e melhora tree-shaking.

---

## 10. Galeria: grid fixo em vez de masonry

**Decisão:** Grid CSS com `grid-row: span 2` para simular masonry, sem biblioteca externa.

**Motivo:** O prompt pede "grid moderno" mas não especifica biblioteca. O CSS Grid nativo foi preferido para evitar dependências externas não homologadas.

---

## 11. Paleta Material

**Decisão:** O tema Angular Material usa `$azure-palette` e `$blue-palette` como base.

**Motivo:** O Material 3 theming requer paletas do sistema. A paleta do Material é sobreposta pelos CSS custom properties (--color-gold, etc.) que aplicam a identidade visual real da marca. O Material é usado apenas para componentes de formulário (inputs, selects).

---

## 12. Crédito blacktechdigital

**Decisão:** Link do Instagram de crédito usa `https://instagram.com/blacktechdigital` conforme especificado no prompt.

**Motivo:** O prompt define explicitamente este URL como placeholder a confirmar/substituir. Foi usado tal como especificado.

---

## 13. Textos de conteúdo (história, proposta de valor)

**Decisão:** Textos de exemplo em Português para a secção "Sobre", claramente marcados como `[SUBSTITUIR PELO TEXTO REAL]`.

**Motivo:** Sem história real fornecida pelo cliente. Os textos são genéricos e plausíveis para uma barbearia, mas devem ser substituídos.

---

## 14. Preços dos serviços

**Decisão:** `[€XX]` como placeholder em todos os preços.

**Motivo:** Sem tabela de preços real fornecida. Qualquer valor inventado seria enganoso.

---

## 15. Scroll Scrubbing — Biblioteca GSAP vs. implementação manual

**Decisão:** Usar GSAP ScrollTrigger (v3.15) para pin + scrub.

**Alternativa considerada:** Implementação manual com `IntersectionObserver` + `wheel`/`touchmove` events + `requestAnimationFrame`.

**Motivo da escolha:**
- GSAP ScrollTrigger resolve edge cases difíceis de forma robusta: momentum scroll no iOS, overscroll behavior, scroll containers aninhados, resize durante pin.
- `scrub: true` oferece mapeamento 1:1 scroll→progresso nativo, sem lógica de normalização de delta wheel/touch.
- Maturidade: 8+ anos, usado em sites da Apple, Awwwards, etc.
- Pacote bem mantido, 50k+ estrelas GitHub, npm com 1M+ downloads/semana.
- Tamanho razoável (≈67 KB gzip) para o valor entregue.

**Suposição:** O `scrubLength` de 4 (Hero) e 3.5 (About) foi escolhido como valor razoável para dar tempo de leitura aos textos. Deve ser ajustado após testes com utilizadores reais ou vídeos reais.

---

## 16. Canvas DPR scaling

**Decisão:** `canvas.width/height` são definidos em pixels físicos (CSS px × devicePixelRatio). O CSS `width/height` do elemento permanece `100%`/`100%`. Não se usa `ctx.scale()` depois de redimensionar (reset do contexto).

**Motivo:** Evita texto/imagem borrada em ecrãs Retina. `ctx.scale()` após reset de canvas dimensions não tem efeito — o contexto é reiniciado com `ctx.setTransform(1,0,0,1,0,0)`.

---

## 17. Frames placeholder SVG

**Decisão:** Os placeholders são ficheiros SVG (extensão `.jpg`) gerados por `generate-placeholders.mjs`.

**Motivo:** O browser carrega SVG independentemente da extensão quando a imagem é criada via `new Image()` e carregada por conteúdo MIME. Os placeholders exibem claramente o número do frame, o progresso percentual e instruções de substituição — nunca simulam frames reais.
