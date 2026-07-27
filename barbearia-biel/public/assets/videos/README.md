# Vídeos de Origem para Scroll Scrubbing

## Estrutura esperada

```
public/assets/videos/
├── hero/
│   └── source.mp4    ← colar aqui o vídeo da secção Hero
└── about/
    └── source.mp4    ← colar aqui o vídeo da secção Sobre
```

## Como usar

1. **Coloque o vídeo** `.mp4` na pasta correspondente (`hero/` ou `about/`).
2. **Certifique-se que o ffmpeg está instalado**:
   - Windows: `winget install --id Gyan.FFmpeg`
   - macOS: `brew install ffmpeg`
3. **Extraia os frames** executando na raiz do projeto:
   ```bash
   npm run extract-frames
   ```
   Isto gera automaticamente `frame-01.jpg` a `frame-15.jpg` em `public/assets/frames/<secção>/`.
4. **Recarregue o browser** — os frames reais substituem os placeholders SVG.

## Especificações recomendadas para os vídeos

| Propriedade | Recomendado |
|---|---|
| Formato | MP4 (H.264) |
| Resolução | 1920×1080 mínimo |
| Duração | 3–10 segundos (sem áudio) |
| Orientação | Landscape |
| Conteúdo Hero | Interior da barbearia, cadeira, corte em andamento |
| Conteúdo About | Barbeiro a trabalhar, detalhes de ferramentas, ambiente |

## O que o script faz

O script `scripts/extract-frames.mjs`:
- Lê a duração total do vídeo via `ffprobe`
- Distribui 15 timestamps uniformemente (0% a 100% da duração)
- Extrai um frame JPEG de alta qualidade em cada timestamp
- Normaliza a largura para 1920px
- Nomeia os ficheiros `frame-01.jpg` a `frame-15.jpg`

Os frames são carregados em memória no browser via preload antes da interação de scroll,
garantindo troca instantânea estilo flipbook sem requisições de rede adicionais.
