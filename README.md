# Cabana Shalom

Site institucional da Cabana Shalom, desenvolvido com HTML, CSS e JavaScript puro, sem frameworks, bibliotecas ou etapa de build. Pronto para hospedagem estática.

> **Status:** estrutura inicial. O design e o conteúdo ainda não foram desenvolvidos.

## Estrutura

```
CabanaShalom/
├── index.html              # Página inicial
├── 404.html                # Página de erro (usada por GitHub Pages, Netlify, Cloudflare Pages)
├── robots.txt              # Regras para buscadores
├── .nojekyll               # Desativa o processamento Jekyll no GitHub Pages
├── .editorconfig           # Padronização de indentação e codificação
├── .gitignore
├── README.md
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
    ├── images/             # Fotos e ilustrações
    ├── videos/             # Vídeos
    └── icons/              # Ícones e favicon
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
- **Novas páginas:** criar na raiz como `nome-da-pagina.html`, reutilizando os mesmos CSS e o mesmo `main.js`.
- **Caminhos:** `index.html` usa caminhos relativos (`assets/...`); `404.html` usa caminhos absolutos (`/assets/...`) porque pode ser servida a partir de qualquer URL.
- **Acessibilidade:** `lang="pt-BR"`, link "Ir para o conteúdo", foco visível e respeito a `prefers-reduced-motion`.

## Pendências desta etapa

- Definir `meta description`, favicon e domínio (para `sitemap.xml` e `robots.txt`).
- Definir identidade visual (cores, tipografia) em `variables.css`.
- Receber o conteúdo oficial (textos, fotos, contatos) antes de montar as páginas.
