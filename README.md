# Cabana Shalom

Site institucional da Cabana Shalom, publicado em https://gabrielresmini.github.io/CabanaShalom/ e desenvolvido com HTML, CSS e JavaScript puros para GitHub Pages.

> **Status:** landing page responsiva com galeria, FAQ e contatos. O projeto não usa etapa de build.

## Estrutura

```
CabanaShalom/
├── index.html              # Página inicial
├── 404.html                # Página de erro (GitHub Pages, Netlify, Cloudflare Pages)
├── robots.txt              # Regras para buscadores
├── .nojekyll               # Desativa o processamento Jekyll no GitHub Pages
├── .editorconfig           # Padronização de indentação e codificação
├── .gitignore
├── README.md
├── pages/                  # Demais páginas do site (além da inicial)
│   └── design-system.reference.txt # Referência de estilos, não publicada como página
└── assets/
    ├── css/
    │   ├── variables.css   # Design tokens (cores, tipografia, espaçamentos)
    │   ├── base.css        # Reset e estilos globais
    │   ├── layout.css      # Container, header, footer, grids
    │   └── components.css  # Componentes reutilizáveis
    ├── js/
    │   ├── main.js         # Ponto de entrada
    │   └── modules/        # Um módulo por responsabilidade
    │       └── navigation.js
    ├── images/
    │   ├── photos/         # Fotos
    │   └── logo/           # Logotipo e variações
    ├── videos/             # Vídeos
    ├── icons/              # Ícones e favicon
    └── fonts/              # Fontes locais (se forem usadas)
```

## Como executar

Não há dependências nem build. Por usar módulos JavaScript (`type="module"`), o site precisa ser servido por HTTP; abrir o `index.html` direto pelo navegador (`file://`) pode bloquear o script. Use qualquer servidor estático local:

```bash
# Python 3
python3 -m http.server 8000

# ou Node.js
npx serve .
```

Depois acesse `http://localhost:8000`. A extensão **Live Server**, do VS Code, também funciona.

## Design system

Identidade "luxo natural": madeira e natureza como protagonistas, com bastante espaço visual. Os tokens ficam em `assets/css/variables.css`.

| Token | Valor | Uso |
|---|---|---|
| `--color-forest` | `#263D32` | Cor institucional, botão principal, títulos |
| `--color-forest-deep` | `#1D2B24` | Rodapé e seções escuras |
| `--color-ivory` | `#F5F1E8` | Fundo principal |
| `--color-wood` | `#8A6246` | Detalhes, ícones, links em hover |
| `--color-sand` | `#D8C7A7` | Fundos secundários |
| `--color-charcoal` | `#38372F` | Texto principal |

- **Fontes:** Cormorant Garamond (títulos) e Manrope (textos e interface), carregadas do Google Fonts com `display=swap`. Se falharem, entram Georgia e Arial.
- **Classes disponíveis:** `.container`, `.section` (+ `--sand`, `--forest`, `--dark`), `.grid` (+ `--2`, `--3`), `.btn` (+ `--primary`, `--secondary`), `.card`, `.icon`, `.media` (+ `--wide`, `--photo`, `--square`), `.eyebrow`, `.lead`.
- **Contraste:** texto carvão sobre marfim 10,6:1; marfim sobre verde-floresta 10,4:1; madeira sobre marfim 4,8:1 (passa AA). **Não usar texto madeira sobre areia** (3,2:1, abaixo do mínimo).
- **Referência visual antiga:** `pages/design-system.reference.txt` foi mantida para consulta e não é publicada como página HTML.

## Hospedagem

Por ser 100% estático, basta publicar a raiz do repositório em qualquer serviço de hospedagem estática:

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.
- **Netlify / Cloudflare Pages / Vercel:** apontar para o repositório, sem comando de build e com diretório de publicação na raiz (`/`).

## Convenções

- **Responsabilidade por arquivo:** estrutura em HTML, aparência em CSS, comportamento em JS.
- **CSS:** valores recorrentes ficam em `variables.css`; abordagem mobile-first, com `@media (min-width: ...)` para telas maiores.
- **JS:** um módulo por funcionalidade em `assets/js/modules/`, registrado em `main.js`.
- **Novas páginas:** considerar o prefixo `/CabanaShalom/` no GitHub Pages; validar caminhos antes de publicar.
- **Mídias:** fotos em `assets/images/photos/`, logotipo em `assets/images/logo/`, vídeos em `assets/videos/`. Usar nomes em minúsculas, sem espaços nem acentos (ex.: `foto-01.jpg`), e otimizar o tamanho antes de enviar.
- **Caminhos:** a página inicial usa caminhos relativos (`assets/...`); `404.html` usa caminhos absolutos com prefixo `/CabanaShalom/`.
- **Acessibilidade:** `lang="pt-BR"`, link "Ir para o conteúdo", foco visível e respeito a `prefers-reduced-motion`.

## Manutenção

- A URL do site e os metadados usam o caminho do projeto `/CabanaShalom/`.
- O hero usa `assets/images/photos/hero-cabana.webp` (versão otimizada, 1086 × 1448); o JPEG original é mantido como fallback.
- O vídeo usado pela página está em `assets/videos/`; o arquivo duplicado da raiz foi removido.
- O sitemap está em `sitemap.xml`. Envie a URL `https://gabrielresmini.github.io/CabanaShalom/sitemap.xml` pelo Google Search Console.
- Valores e disponibilidade são consultados pelo WhatsApp. Horários, cancelamento, estadia mínima, taxa pet e orientações de acesso aguardam confirmação da anfitriã.
