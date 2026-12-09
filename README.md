# Cabana Shalom

Site institucional da Cabana Shalom, desenvolvido com HTML, CSS e JavaScript puro, sem frameworks, bibliotecas ou etapa de build. Pronto para hospedagem estática.

> **Status:** estrutura inicial. O design e o conteúdo ainda não foram desenvolvidos.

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

## Hospedagem

Por ser 100% estático, basta publicar a raiz do repositório em qualquer serviço de hospedagem estática:

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.
- **Netlify / Cloudflare Pages / Vercel:** apontar para o repositório, sem comando de build e com diretório de publicação na raiz (`/`).

## Convenções

- **Responsabilidade por arquivo:** estrutura em HTML, aparência em CSS, comportamento em JS.
- **CSS:** valores recorrentes ficam em `variables.css`; abordagem mobile-first, com `@media (min-width: ...)` para telas maiores.
- **JS:** um módulo por funcionalidade em `assets/js/modules/`, registrado em `main.js`.
- **Novas páginas:** criar em `pages/` como `nome-da-pagina.html`, usando caminhos a partir da raiz (`/assets/...`) para os CSS, JS e mídias.
- **Mídias:** fotos em `assets/images/photos/`, logotipo em `assets/images/logo/`, vídeos em `assets/videos/`. Usar nomes em minúsculas, sem espaços nem acentos (ex.: `foto-01.jpg`), e otimizar o tamanho antes de enviar.
- **Caminhos:** `index.html` usa caminhos relativos (`assets/...`); `404.html` e as páginas em `pages/` usam caminhos absolutos (`/assets/...`), porque ficam em pastas diferentes da raiz.
- **Acessibilidade:** `lang="pt-BR"`, link "Ir para o conteúdo", foco visível e respeito a `prefers-reduced-motion`.

## Pendências desta etapa

- Definir `meta description`, favicon e domínio (para `sitemap.xml` e `robots.txt`).
- Definir identidade visual (cores, tipografia) em `variables.css`.
- Receber o conteúdo oficial (textos, fotos, contatos) antes de montar as páginas.
