## PROMPT

Crie uma landing page moderna, de alto impacto visual, para uma barbearia chamada **"Barbearia Biel"**, localizada em **Ovar, Portugal**. O objetivo é impressionar visualmente o visitante logo nos primeiros segundos e convertê-lo em cliente através de um agendamento.

### 0. Guard Rails para a IA (seguir rigorosamente)

- **Nunca invente ou alucine informações factuais.** Se não houver dado real fornecido (endereço exato, telefone, horário de funcionamento, avaliações de clientes, número de anos de atuação, etc.), utilize um placeholder claramente identificado (ex: `[INSERIR ENDEREÇO REAL]`, `[TELEFONE A CONFIRMAR]`) em vez de criar dados fictícios como se fossem reais.
- **Não afirme integrações, APIs ou serviços que não foram efetivamente implementados.** Se uma funcionalidade (ex: agendamento online, envio de e-mail) ainda não estiver 100% funcional, deixe isso explícito no código/comentários e no README, nunca simule sucesso.
- **Não crie dependências, bibliotecas, pacotes ou versões que não existem.** Antes de referenciar qualquer pacote do Angular, Material ou de terceiros, confirmar que ele existe e é compatível com a versão do Angular utilizada.
- **Não gere depoimentos, avaliações, nomes de clientes reais ou fotos reais.** Use claramente marcados como "Depoimento de exemplo — substituir por depoimento real".
- **Sempre declare suposições feitas.** Sempre que uma decisão de design/conteúdo não estiver especificada no prompt, a IA deve registrar a suposição tomada em um arquivo `DECISIONS.md` ou seção equivalente do README, em vez de simplesmente decidir silenciosamente.
- **Não gere links quebrados ou fictícios.** Links de redes sociais, mapas, WhatsApp, etc. devem usar placeholders explícitos até serem substituídos pelos dados reais do cliente.
- **Priorize consistência sobre criatividade não solicitada.** Não adicionar seções, bibliotecas ou funcionalidades fora do escopo definido neste prompt sem antes sinalizar a sugestão separadamente.
- **Sempre valide antes de "concluir" uma tarefa.** Cada tarefa (ver seção 7) só deve ser marcada como concluída após uma verificação básica (build sem erros, lint sem erros críticos, responsividade testada).

### 1. Direção de Arte / Estilo Visual
- Estilo **cinematográfico, premium e moderno** — pense em um trailer de filme ou uma campanha publicitária de luxo, não em um site "template" genérico.
- Paleta de cores: **preto profundo (#0A0A0A / #121212), dourado (#C9A227 ou #D4AF37) e branco (#F5F5F5)**, usados com muito contraste e espaço negativo.
- Tipografia: uma fonte serifada ou display elegante para títulos (ex: "Playfair Display", "Cormorant", "Bodoni Moda") combinada com uma sans-serif limpa para textos (ex: "Inter", "Manrope", "Poppins").
- Uso generoso de **espaço em branco/negro**, grades assimétricas e tipografia em destaque (títulos grandes, `letter-spacing` amplo em maiúsculas para labels).
- Efeitos cinematográficos:
  - Hero em tela cheia com imagem/vídeo de fundo escurecido (overlay preto com opacidade) e leve efeito de **parallax** ao rolar.
  - Transições suaves com **fade-in / slide-up** ao entrar cada seção na viewport (scroll reveal).
  - Detalhes dourados sutis (linhas finas, ícones, bordas) que remetem a luxo, sem exagerar.
  - Microinterações nos botões (hover com brilho dourado ou leve zoom na imagem de fundo).
- **Design totalmente responsivo e obrigatoriamente Mobile-First**: construa o layout, tipografia e espaçamentos primeiro para telas pequenas (a partir de ~360px) e depois adapte progressivamente para tablet e desktop usando breakpoints (ex: 480px, 768px, 1024px, 1440px). Toda a estilização em CSS/SCSS deve seguir a lógica mobile-first (media queries com `min-width`, nunca o inverso).
- Atenção especial à experiência em smartphones: botões com área de toque confortável (mínimo 44x44px), menu hambúrguer para navegação mobile, imagens e vídeos otimizados para carregamento rápido em redes móveis, e textos legíveis sem necessidade de zoom.
- O site deve se adaptar automaticamente ("auto responsivo") a qualquer tamanho de tela sem quebra de layout, imagens cortadas ou elementos sobrepostos, testando visualmente em pelo menos: smartphone pequeno, smartphone grande, tablet e desktop.

### 2. Estrutura de Seções (nesta ordem)

**1. Hero (acima da dobra)**
- Nome "Barbearia Biel" em destaque com tipografia grande.
- Frase de impacto (headline + subheadline) transmitindo tradição, estilo e confiança.
- Imagem ou vídeo de fundo (cadeira de barbearia, corte em andamento, ambiente da loja) com overlay escuro.
- Botão CTA principal: **"Agendar Horário"** (dourado, com hover animado).
- Indicação da cidade: "Ovar, Portugal".

**2. Sobre a Barbearia**
- Texto curto contando a história/proposta da barbearia (autenticidade, tradição + modernidade).
- Foto do espaço ou do barbeiro trabalhando.
- Pequenos destaques em ícones (ex: anos de experiência, nº de clientes atendidos, produtos premium) — usar placeholders se o número real não for informado.

**3. Serviços e Preços**
- Cards de serviços: Corte de cabelo, Barba, Combo (Corte + Barba), Sobrancelha, Tratamentos capilares, etc.
- Preço de cada serviço em destaque (placeholder até confirmação do dono).
- Cada card com ícone/imagem, nome do serviço, breve descrição e preço.
- Botão de agendamento em cada card ou ao final da seção.

**4. Galeria / Portfólio**
- Grid de fotos em alta qualidade mostrando cortes realizados, ambiente da barbearia e detalhes.
- Efeito hover com zoom sutil e leve overlay dourado.
- Layout tipo masonry ou grid moderno, não um carrossel genérico.

**5. Depoimentos de Clientes**
- Cards de depoimentos (nome, foto opcional, avaliação em estrelas douradas, texto curto).
- **Usar apenas depoimentos de exemplo claramente identificados como placeholder** (nunca inventar depoimentos reais).
- Pode ser um carrossel horizontal com scroll suave.

**6. Agendamento Online**
- Seção com formulário ou botão de destaque para marcar horário (nome, telefone/email, serviço desejado, data/hora preferida).
- Deixar preparado para integração futura com um sistema de agendamento — deixar explícito no README se ainda não estiver conectado a um backend real.
- CTA reforçado: botão de WhatsApp direto também é bem-vindo (link placeholder).

**7. Localização / Mapa**
- Endereço da barbearia em Ovar (placeholder até confirmação).
- Mapa incorporado (Google Maps embed).
- Horário de funcionamento (placeholder até confirmação).
- Botão "Como chegar" linkando ao Google Maps.

**8. Redes Sociais**
- Ícones/links para Instagram, Facebook, TikTok, WhatsApp (placeholders até os links reais serem fornecidos).

**9. Rodapé (Footer)**
- Logo/nome, links rápidos de navegação, redes sociais, endereço, telefone, horário resumido.
- Espaço reservado/preparado para o logo (ainda não definido) — usar por enquanto o nome estilizado em tipografia como "logo temporário".
- Texto de crédito: **"Feito por blacktechdigital"**.
- Ícone do Instagram ao lado do texto de crédito, linkando para a página do Instagram da blacktechdigital (usar placeholder de URL, ex: `https://instagram.com/blacktechdigital`, a confirmar/substituir pelo link real).
- Aviso de direitos autorais (© ano atual + nome da barbearia).

### 3. Requisitos Técnicos

- **Framework: Angular** (versão estável mais recente em LTS) — não utilizar React ou Next.js.
- **Angular Material** para os componentes de UI (botões, cards, formulários, toolbar, dialogs, inputs do formulário de agendamento, etc.), customizando o tema do Material para refletir a paleta preto/dourado/branco definida na seção 1 (usar Material 3 theming / `mat.theme` com paleta customizada).
- Código limpo, semântico (HTML5) e totalmente componentizado (um componente Angular por seção da página).
- **Organização do código por contexto (feature-based folders)**, por exemplo:
  ```
  src/app/
  ├── core/                 # serviços singleton, guards, interceptors
  ├── shared/                # componentes, pipes e diretivas reutilizáveis
  ├── features/
  │   ├── hero/
  │   ├── about/
  │   ├── services/
  │   ├── gallery/
  │   ├── testimonials/
  │   ├── booking/
  │   ├── location/
  │   ├── social-links/
  │   └── footer/
  ├── layout/                # header, footer, wrapper geral
  └── seo/                   # serviços de meta tags, schema.org, sitemap
  ```
- Totalmente responsivo e **Mobile-First** por padrão de desenvolvimento (mobile, tablet, desktop, nessa ordem de prioridade).
- Performance otimizada: imagens em formato moderno (WebP), lazy loading, compressão de assets, lazy loading de módulos/rotas Angular quando aplicável.
- Acessibilidade básica: contraste adequado, textos alternativos (`alt`) em imagens, hierarquia correta de headings (`h1`, `h2`, `h3`), atributos ARIA nos componentes Material quando necessário.
- Animações leves e performáticas (usar Angular Animations API ou `IntersectionObserver` nativo, sem bibliotecas pesadas desnecessárias).

### 4. SEO (obrigatório)

- **Meta tags completas**: `title`, `description`, `keywords` focados em "barbearia em Ovar", "corte de cabelo Ovar", "Barbearia Biel", etc., gerenciadas via `Meta` e `Title` services do Angular.
- **Open Graph e Twitter Cards** para compartilhamento em redes sociais (imagem, título, descrição).
- **Dados estruturados (Schema.org / JSON-LD)** do tipo `LocalBusiness` / `HairSalon` com nome, endereço, telefone, horário de funcionamento e avaliação — usando dados reais quando disponíveis, ou placeholders explícitos quando não.
- Considerar **Angular Universal (SSR)** ou pré-renderização (SSG) para garantir que o conteúdo seja indexável pelos motores de busca, já que uma SPA Angular pura sem SSR pode prejudicar o SEO.
- Estrutura de headings hierárquica e correta (apenas um `h1` por página).
- **Sitemap.xml** gerado automaticamente.
- **robots.txt** configurado, permitindo indexação total do site pelos motores de busca, referenciando o sitemap. Exemplo de conteúdo esperado:

```
User-agent: *
Allow: /

Sitemap: https://www.barbeariabiel.pt/sitemap.xml
```

- Texto com palavras-chave locais relevantes (Ovar, Portugal, barbearia, corte masculino, barba) distribuído naturalmente pelo conteúdo (sem keyword stuffing).
- Otimização para **SEO local**: nome, endereço e telefone (NAP) consistentes em todo o site, e presença nos dados estruturados.

### 5. Conteúdo de apoio (placeholders a preencher)
- Nome atual: **Barbearia Biel** (nome provisório — deixar fácil de trocar depois, já que o dono pretende renomear futuramente). Centralizar em uma constante/config (ex: `business.config.ts`) para facilitar a troca futura sem editar múltiplos arquivos.
- Cidade: Ovar, Portugal.
- Serviços sugeridos: Corte de Cabelo, Barba, Combo Corte + Barba, Sobrancelha, Coloração, Tratamento Capilar.
- Deixar todos os textos, preços e imagens como placeholders claramente identificados para fácil substituição futura.

### 6. Skills, MCPs e Plugins (uso opcional e criterioso)

- Se o agente tiver acesso a **skills, MCP servers ou plugins** que possam melhorar a geração do site (ex: geração de componentes Angular/Material, geração de imagens/ícones, validação de SEO, geração de sitemap), pode utilizá-los.
- **Critério obrigatório de seleção:** usar apenas ferramentas homologadas/oficiais (ex: pacotes com selo oficial do Angular, do time do Material Design, ou do próprio MCP registry da Anthropic) e que tenham **boa reputação/avaliação nas comunidades** (ex: alto número de downloads no npm, boa avaliação no GitHub/estrelas, manutenção ativa recente).
- Evitar pacotes obscuros, sem manutenção, com poucas estrelas ou sem documentação clara.
- Registrar no README quais skills/MCPs/plugins foram efetivamente utilizados e por quê.

### 7. Quebra do Desenvolvimento em Tarefas (Task Breakdown)

Divida todo o processo de desenvolvimento em tarefas menores e sequenciais, de forma a otimizar o uso de contexto e tokens do agente. Sugestão de quebra:

1. **Setup do projeto**: inicializar projeto Angular, configurar Angular Material, configurar tema customizado (preto/dourado/branco), configurar estrutura de pastas por contexto.
2. **Layout base**: criar `layout` (header/navbar responsivo com Material toolbar + menu mobile, footer).
3. **Feature: Hero**.
4. **Feature: About/Sobre**.
5. **Feature: Services/Serviços e Preços**.
6. **Feature: Gallery/Galeria**.
7. **Feature: Testimonials/Depoimentos**.
8. **Feature: Booking/Agendamento**.
9. **Feature: Location/Mapa e Localização**.
10. **Feature: Social Links/Redes Sociais** + footer com crédito "Feito por blacktechdigital" e ícone do Instagram.
11. **Camada de SEO**: meta tags, JSON-LD, sitemap.xml, robots.txt, avaliação de SSR/SSG.
12. **Revisão de responsividade e acessibilidade** (mobile-first, contraste, ARIA).
13. **Documentação final**: gerar README.md completo.

- **Sempre que fizer sentido, o agente pode criar subagentes especializados por contexto** (ex: um subagente focado só na feature de Booking, outro só em SEO, outro só em estilização/tema Material) para paralelizar e isolar o contexto de cada tarefa, evitando que informações de uma parte do projeto poluam o raciocínio de outra.
- Cada tarefa deve ser tratada como uma unidade fechada: ao concluir, validar (build/lint) antes de avançar para a próxima, evitando retrabalho e desperdício de tokens.

### 8. Economia e Estratégia de Tokens

- Gerar o código de forma **incremental e modular**, tarefa por tarefa (ver seção 7), evitando reprocessar ou reescrever arquivos inteiros já finalizados sem necessidade.
- Reaproveitar componentes, estilos e configurações já gerados em vez de duplicar código entre features.
- Ao gerar código extenso (ex: temas do Material, dados estruturados JSON-LD), preferir gerar uma única vez em um arquivo de configuração centralizado, referenciado pelos demais componentes, em vez de repetir o mesmo bloco em múltiplos arquivos.
- Evitar explicações redundantes no meio do código; comentários devem ser objetivos e apenas onde agregam clareza real.
- Priorizar diffs/edições pontuais em vez de recriar arquivos já existentes, sempre que a ferramenta utilizada permitir.

### 9. Documentação Final (README.md)

Ao final de todo o desenvolvimento, gerar um **README.md** completo na raiz do repositório, contendo:

- Visão geral do projeto (o que é, objetivo, stack utilizada: Angular + Angular Material).
- Estrutura de pastas explicada (o que fica em `core`, `shared`, `features`, `layout`, `seo`).
- Instruções de instalação e execução local (`npm install`, `ng serve`, build de produção).
- Lista de todas as features/seções implementadas.
- Explicação de como trocar o nome "Barbearia Biel" pelo nome definitivo (arquivo de config centralizado).
- Explicação da implementação de SEO (meta tags, JSON-LD, sitemap, robots.txt) e, se aplicável, SSR/SSG.
- Lista de todos os **placeholders** que ainda precisam ser substituídos por dados reais (endereço, telefone, horários, depoimentos, links de redes sociais, imagens, logo).
- Lista de skills/MCPs/plugins utilizados (se houver) e justificativa de escolha.
- Seção `DECISIONS.md`/`Decisões de Design` (pode estar dentro do próprio README) registrando toda suposição assumida pela IA durante o desenvolvimento (conforme guard rails da seção 0).
- Créditos: "Feito por blacktechdigital".

---

### Observação final
Como o nome "Barbearia Biel" é provisório, estruture o código de forma que o nome/marca esteja centralizado em uma única configuração (ex: `business.config.ts`), facilitando a troca para o nome definitivo no futuro sem precisar editar múltiplos arquivos.