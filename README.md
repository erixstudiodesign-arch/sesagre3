# SESAGRE — site estático

Site da locadora de máquinas pesadas (Caruaru/PE). Visual aprovado: azul
`#011B57`, laranja `#fe6b00`, Montserrat + Open Sans.

## Estrutura

```
index.html                    home (páginaprincipal)
cookies.html                  política de cookies
politica-de-privacidade.html  política de privacidade
sesagre3/css/input.css          origem do CSS (Tailwind + customizado)
sesagre3/css/styles.css         CSS compilado, minificado (usado pelas 3 páginas)
sesagre3/fonts/                 woff2 locais (Montserrat e Open Sans)
sesagre3/hero-frames/hd/        frames desktop AVIF (1920 px, preferido)
sesagre3/hero-frames/hd-m/      frames mobile AVIF (1600 px, preferido)
sesagre3/hero-frames/opt/       frames desktop WebP (1280 px, fallback)
sesagre3/hero-frames/opt-m/     frames mobile WebP (960 px, fallback)
sesagre3/catalog/               imagens 1920 px
sesagre3/catalog/1280/          versões 1280 px (srcset)
sesagre3/brand/                 logo, wordmark, og-image
_fontes/                      arquivos de apoio (fora do deploy)
robots.txt, sitemap.xml       arquivos de SEO
favicon.ico, favicon.svg, apple-touch-icon.png
tailwind.config.js, package.json
```

`_fontes/` não faz parte do deploy (ver `.gitignore`).

## Compilar o CSS

Requer Node 18+ (Tailwind CLI 3.4):

```
npm install
npm run build:css
```

O comando gera `sesagre3/css/styles.css` a partir das três páginas HTML e de
`sesagre3/css/input.css`. Publique sempre o arquivo compilado.

## Publicar

1. Envie por FTP os arquivos HTML, `sesagre3/` (exceto os itens do `.gitignore`),
   `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `robots.txt` e
   `sitemap.xml` para a raiz de `https://www.sesagre.com.br/`.
2. Confirme que `index.html` abre como página inicial e que os links legais
   funcionam.
3. Não publicar `node_modules/`, `package.json`, `input.css`, `_fontes/` nem o
   ZIP de origem.

O relatório completo da auditoria (mudanças, pesos, marcadores e pendências) está em `RELATORIO.md`.

## Checklist de confirmação com o cliente

Todos os marcadores `[CONFIRMAR COM CLIENTE: ...]` devem ser substituídos antes
da publicação final:

- CNPJ da razão social (presente no rodapé das 3 páginas).
- E-mail com domínio próprio (hoje aparece `sesagrelocamaquinas@hotmail.com`).
- Encarregado de proteção de dados (DPO) e e-mail de contato (páginas legais).
- Prazo real de atendimento em campo e estrutura da equipe.
- Itens do checklist de inspeção e eventual emissão de laudos.
- Opção de compra (RPO) e crédito de equity.
- ID do GA4, caso se decida implementar a opção 2 de cookies.
- Coordenadas geográficas exatas, se desejar incluir `geo` no JSON-LD.
