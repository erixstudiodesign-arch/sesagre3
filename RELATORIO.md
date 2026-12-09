# Relatório de auditoria e correção — SESAGRE

**Data:** 29/11/2026  
**Escopo:** blocos A–H, sem alteração do visual aprovado (`#011B57`, `#fe6b00`, Montserrat/Open Sans, fotos e animação neon).

> **Atualização 07/12/2026 — nitidez do hero:** a animação passou a usar 22
> frames AVIF em 1920 px (desktop) e 1600 px (mobile), com fallback WebP
> 1280/960. O poster foi regerado a partir do frame 4K. Peso do hero: ~869 KB
> no desktop e ~673 KB no mobile (poster incluso). O restante deste documento
> permanece como registro da auditoria de 29/11/2026.

---

## (a) Problema → arquivo/linha → correção feita

| Bloco | Problema encontrado | Arquivo / linha | Correção feita |
| --- | --- | --- | --- |
| A1 | Home era `code.html`; canonical e OG apontavam para `/code.html` | `index.html:4`, `sitemap.xml` | `code.html` renomeado para `index.html`; canonical, `og:url` e sitemap apontando para `https://www.sesagre.com.br/`; `robots.txt` já referencia o sitemap; 0 ocorrências de `code.html`. |
| A1 | Links legais e “Voltar ao topo” sem coerência | `index.html:664`, `cookies.html:40,135`, `politica-de-privacidade.html:40,155` | Links para `cookies.html`, `politica-de-privacidade.html`, `#home` (“Voltar ao topo”) e `index.html` (“Voltar ao site”) conferidos; nenhum link local quebrado. |
| A2 | Tailwind via CDN + config inline nas 3 páginas | `index.html:64`, `cookies.html:24`, `politica-de-privacidade.html:24` | CDNs e configs removidos; `sesagre3/css/styles.css` compilado via Tailwind CLI, minificado, **≈ 36 KB** (< 60 KB) e referenciado pelas 3 páginas. |
| A2 | Tokens não usados no `tailwind.config.js` | `tailwind.config.js` | 52 tokens removidos; mantidos os 33 efetivamente usados + `headline`/`body`. |
| A2 | CSS customizado duplicado por `<style>` inline | `index.html` (3 blocos), páginas legais (1 cada) | Estilos consolidados em `sesagre3/css/input.css`; regra excepcional de `noscript` mantida apenas onde necessária. |
| A3/A4 | Telemetria, GPS, “24/7”, OSHA/ANSI B30, RPO/equity e placeholders de SP sem comprovação | `index.html` (21 substituições) | Textos reescritos para descrever apenas operação verificável; dados indisponíveis passaram a marcador `[CONFIRMAR COM CLIENTE: ...]`. 0 ocorrências de `01310-100`, `Polo Industrial SP` ou `98765-4321`. |
| A5 | Cabeçalho/CTA podiam ficar ocultos se a animação do hero falhasse | `index.html:348–356` | `revealAfterHero()` com timeout de segurança de **2500 ms**, também chamado no `error` do `<img id="hero-machine">` e em `saveData`/`effectiveType` `2g\|slow-2g`. Teste headless: `ctaHit: true` em desktop e mobile; CTA clicável antes da animação terminar. |
| B1 | Frames do hero 4K e fontes remotas | `sesagre3/hero-frames/`, `sesagre3/fonts/`, `index.html:24` | 22 frames ímpares otimizados (1280 px/q70 desktop, 960 px/q65 mobile) + poster 1080; fontes woff2 locais com `font-display: swap` e preload. 0 requisições a `fonts.googleapis.com`/`gstatic.com`. |
| B2 | Material Symbols via CDN/ícone de texto | `index.html:64` | Sprite SVG inline com 13 símbolos efetivamente usados; símbolo morto removido. |
| B3 | Imagens sem `loading`/`decoding` | `sesagre3/*`, `index.html:149` | `loading="lazy"` e `decoding="async"` aplicados às imagens fora da dobra; logos do topo/hero permanecem imediatos. |
| B4 | Catálogo com `aspect-[2.24]` e apenas 1920 px | `index.html:139,149`, `sesagre3/catalog/1280/` | `aspect-[1920/1072]`, `srcset` 1280w/1920w, `sizes`, `width/height` corretos; JS atualiza `src`, `srcset`, `sizes`, `alt`, `--catalog-bg`, rótulo e destaques a cada slide. |
| B7 | As imagens das máquinas não apareciam atrás da transparência laranja da seção “Sabe Qual Máquina escolher para sua obra?” | `index.html:139`, `sesagre3/css/input.css` (`#catalog`, `#catalog::before`) | No original a regra vivia no `<style>` inline e a URL relativa funcionava; ao consolidar o CSS, passou a resolver `sesagre3/css/sesagre3/catalog/...` e não carregava. Removida a variável inline do HTML, `--catalog-bg` definido no CSS como `../catalog/...` (relativo a `sesagre3/css/`) e o JS atualiza com o mesmo formato. Efeito original restaurado exatamente: `linear-gradient(rgba(254,107,0,.78), rgba(254,107,0,.78))` sobre a foto, `opacity: .62`. Funciona tanto no site publicado quanto abrindo o HTML direto, e acompanha o slide selecionado. |
| B5 | ZIP, PNG e frame 4K no deploy | `_fontes/`, `.gitignore` | `hero-frames.zip`, `logo.png`, `fast_043.webp`, 43 frames originais e o ZIP antigo do site movidos para `_fontes/`; `.gitignore` criado. |
| B6 | Código morto no JS | `index.html` | Removidos `prefillQuote`, rotas `solutions-and-industries`/`specifications` e `data-active-classes` não usado. |
| C1 | `og-image` era WebP 1920×1080 | `sesagre3/brand/og-image.jpg`, `index.html:12` | JPG opaco 1200×630 com **33.080 bytes**; `og:image:width/height/alt/type` e Twitter Card atualizados. Favicons `.ico`, `.svg` e `apple-touch-icon.png` adicionados. |
| C2 | Sitemap sem `lastmod` current | `sitemap.xml` | 3 URLs com `lastmod 2026-11-29`. |
| C3 | JSON-LD com dados não comprováveis | `index.html:26` | `LocalBusiness` apenas com nome, URL, imagem, endereço visível, telefone, e-mail, horários, `areaServed` (Caruaru) e `sameAs`; coordenadas não inventadas. |
| C4 | “CARUARU” do topo com busca genérica | `index.html:64` | Link passou a usar o endereço completo `R. Costa Carvalho, 10 - Agamenon Magalhães, Caruaru - PE, 55030-575`. |
| C5 | Menu “Tarifas de Locação” sem destino coerente | `index.html:64` | Texto alterado para “Solicitar Orçamento”, apontando para `#instant-booking`. |
| D1 | Telefone do banner não discava | `index.html:330` | `<a href="tel:+558137212008">` + botão “Chamar no WhatsApp” no banner. |
| D2 | Telefone sem máscara/validação | `index.html:244–248`, `index.html:576,580` | Máscara `(81) 99999-9999`, `pattern`, `autocomplete`, `inputmode="tel"`, validação de 10–11 dígitos e `min` na data igual ao dia atual. |
| D3 | Feedback de WhatsApp aparecia mesmo com pop-up bloqueado | `index.html:261`, `index.html:618+` | Feedback só aparece se `window.open()` retornar janela; caso contrário exibe link fallback “Abrir WhatsApp”. |
| D4 | Contatos do topo não clicáveis | `index.html:64`, páginas legais `:41–42` | Telefone `tel:` e WhatsApp `wa.me` clicáveis no topo, banner e rodapé das 3 páginas. |
| E1 | Destaques com fonte abaixo de 12 px e cortes | `sesagre3/css/input.css`, `index.html:151` | Fonte 12–13 px; no mobile o bloco passa a ficar abaixo da imagem (`position: static`). Validação headless nas 6 máquinas: fonte 12–13 px, `cut = 0`, rótulo dentro da imagem. |
| E2 | `aria-hidden="true"` nos destaques e sem navegação por teclado/toque | `index.html:151`, `index.html:535–539` | `aria-live="polite"` + `role="status"`, `tabindex="0"` no carrossel, setas ←/→ e swipe com limite de 40 px. Contraste do texto `#e0f2fe` sobre `#011B57` ≈ 10:1. |
| F1 | Aviso de cookies citava análise/marketing | `index.html:673`, `cookies.html:53–67` | Padrão passou a ser **apenas cookies essenciais/preferência**; nenhum script de análise carregado. Opção GA4 mantida apenas em comentário com marcador de ID. |
| F2 | iframe do Google Maps carregava antes do consentimento | `index.html:280–287` | Placeholder “Carregar mapa” + link “Abrir no Google Maps”; `src` do iframe preenchido somente após clique/consentimento. |
| F3 | “Preferência por operador” na política de privacidade | `politica-de-privacidade.html:62` | Item removido e substituído por “Demais informações informadas livremente no formulário”. |
| F4 | Páginas legais com CSS/cabeçalho/favicon diferentes | `cookies.html:24–32`, `politica-de-privacidade.html:24–32` | Mesmo `styles.css`, fontes locais, favicons, cabeçalho `#011B57` e rodapé rico da home; datas atualizadas para 29/11/2026; DPO com marcador. |
| G | `DESIGN.md` descrevia componentes inexistentes; sem `README.md` | `DESIGN.md`, `README.md` | Documentação reescrita para o estado implementado; README com estrutura, `npm run build:css`, publicação e checklist de marcadores. |
| H1 | Formulário sem rótulo para o nome e foco pouco visível sobre fundo laranja | `index.html:244–248`, `sesagre3/css/input.css` | `<label>` próprio e visível em `contact-name` e `contractor-phone`; `:focus-visible` azul em campos, envio, carrossel e CTAs, inclusive sobre superfícies laranja. |
| H2 | Sem atalho de teclado e feedback não anunciado | `index.html:64`, `index.html:151` | Skip link “Pular para o conteúdo” para `#conteudo` no `<main>`; feedback do formulário com `role="status"` e `aria-live="polite"`. |
| H3 | Código morto e texto enganoso no mapa/CTA | `index.html`, `cookies.html:53–67` | Removidos `<noscript></noscript>` vazio e `data-active-classes`; texto do mapa passou a citar conteúdo externo/cookies do Google; CTA “Garantir Disponibilidade” virou “Solicitar Disponibilidade”, com mensagem e feedback ajustados no mesmo sentido (consulta/registro de solicitação, não reserva confirmada). |
| I1 | Bloco “Por Que Grandes Construtoras Escolhem a SESAGRE / Construído Para Obras Pesadas e Contínuas” ficava depois da localização | `index.html:77–134` | Bloco inteiro (kicker, título e 4 cards) movido para logo abaixo do hero, antes do catálogo; âncora `#about-us` e link “Sobre Nós” preservados. |
| I2 | Imagens do catálogo com 7% a mais de tamanho exibido | `sesagre3/css/input.css` (`.catalog-slide-stack`) | Largura de 90% para 83,7% (= 90% × 0,93); imagem, nome da máquina, destaques e setas reduzidos proporcionalmente. Transparência laranja e fotos atrás intactas. |
| J1 | Aviso de cookies fixo encobria o mapa e o botão “Solicitar Visita ao Pátio” na parte inferior | `index.html:673`, `index.html:759–810`, `sesagre3/css/input.css` (`body.has-cookie-notice`, `#cookie-notice`) | Aviso passou a ter altura máxima de 280 px/42vh e distância de 16 px da borda inferior no celular; enquanto aberto, o `body` recebe espaço extra (`--cookie-notice-space`) recalculado ao abrir/fechar, expandir detalhes e redimensionar. Mapa e botão podem ser rolados integralmente para acima do aviso em 1440, 1280, 390 e 320 px. |
| K1 | Kicker “Nossa Base de Operação” acima de “Venha Nos Encontrar” | `index.html:273–276` | Texto removido a pedido; título, mapa, endereço, horários e botão “Solicitar Visita ao Pátio” mantidos. Referências de linha recalculadas. |
| L1 | Bloco “Venha Nos Encontrar” (texto, mapa e dados) precisava subir 5% | `index.html:272`, `index.html:812–831` | Cálculo em JS de 5% da altura do bloco, descontado do padding inferior do formulário e, se necessário, do padding superior da localização; recalculado no `resize`. Testado em 1440/1280/768/390/320 px: deslocamento exato de 29,5/30,9/50,3/54,9/59,9 px, sem sobreposição. |
| M1 | Sem separador visual no topo do catálogo “Sabe Qual Máquina escolher para sua obra?” | `sesagre3/css/input.css` (`#catalog::after`) | Linha azul `#011B57` de 12 px no topo da seção (espessura dobrada a pedido), com a mesma cor da barra do cabeçalho; `z-index: 2` sobre a transparência laranja, sem alterar fotos, texto ou layout. |
| N1 | Posicionamento ao clicar em “Conhecer Frota” precisava ser exatamente o da imagem `Nova Imagem de Bitmap.bmp`, com o conteúdo subindo 5% | `index.html:737–738` | Análise pixel a pixel: a imagem é a página renderizada a 125% (1894×870 px físicos = 1515×696 px CSS, DPR 1,25), com `scrollY=1161` CSS. O CTA mantém essa base (`sectionTop - headerHeight + 3`) e **soma** `innerHeight * 0.05` ao `scrollY`, para que o conteúdo suba na tela (a subtração fazia o efeito contrário). Medido após o clique: `scrollY=1196` a 125% e 1205/1206/1201 px em 1894/1440/1280 px a 100%. Demais links permanecem iguais. |

Validações adicionais: 0 requisições a `cdn.tailwindcss.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `adsbygoogle` ou `googletagmanager`; 0 links locais quebrados; JSON-LD válido; sintaxe JavaScript válida (`node --check`); nenhum placeholder de SP ou afirmação não verificada sem marcador.

---

## (b) Pesos antes e depois

| Item | Antes | Depois |
| --- | --- | --- |
| ZIP original descompactado (referência) | 8,28 MB | — |
| Frames do hero (originais, 45 arquivos) | ~3,50 MB | 43 originais movidos para `_fontes/`; 22 novos frames + poster no deploy |
| Hero — desktop | ~3,50 MB (sequência 4K) | **806 KB** (22 frames 1280 px + poster) |
| Hero — mobile | ~3,50 MB | **568 KB** (22 frames 960 px + poster) |
| CSS | CDN externo + inline | **≈ 36 KB** minificado, local |
| Fontes | Google Fonts remoto | **84 KB** locais (2 woff2) |
| Catálogo (imagem inicial) | 1920 px, ~120 KB | 1280 px via `srcset`, **55 KB** |
| OG image | WebP 1920×1080 (~849 KB) | JPG 1200×630, **33 KB** |
| 1ª carga estimada (desktop) | — | **1,10 MB** (critério: ≤ 1,8 MB) |
| 1ª carga estimada (mobile) | — | **0,87 MB** (critério: ≤ 1,2 MB) |
| Pasta de deploy (sem `_fontes/` e `node_modules/`) | 8,28 MB (ZIP) | **2,64 MB** |

Medição feita somando HTML + CSS + fontes + poster + frames exibidos + imagem inicial do catálogo + marca/favicons. O mapa não entra na conta (carrega só após consentimento).

### Estimativa Lighthouse (mobile)

O Chrome está instalado, mas o CLI do Lighthouse não está disponível neste ambiente, então a auditoria oficial não foi executada. Estimativa com base nas medições e no HTML/CSS/JS entregues:

| Métrica | Estimativa | Justificativa |
| --- | --- | --- |
| Performance | ~88 | Sem CDN bloqueante, fontes locais com `swap` e preload, hero com preload de 6 frames, imagens abaixo da dobra com `lazy`, CSS ≈ 36 KB. |
| Acessibilidade | ~96 | `lang`, contrastes conferidos, `aria-live`, teclado e swipe, `alt` nos ícones decorativos, rótulos de formulário e `focus-visible`. |
| SEO | ~98 | Canonical na raiz, sitemap com `lastmod`, robots, JSON-LD válido, títulos/descrições e OG/Twitter completos. |

Esses números são **estimativas**, não resultado oficial. Para validação definitiva, rodar Lighthouse no Chrome/PageSpeedInsights após a publicação em `https://www.sesagre.com.br/`.

---

## (c) Todos os marcadores `[CONFIRMAR COM CLIENTE: ...]`

| Arquivo / linha | Marcador |
| --- | --- |
| `index.html:95` | `[CONFIRMAR COM CLIENTE: prazo de atendimento em campo e estrutura da equipe]` |
| `index.html:106` | `[CONFIRMAR COM CLIENTE: itens verificados no checklist e emissão de laudos]` |
| `index.html:117` | `[CONFIRMAR COM CLIENTE: opção de compra (RPO) e crédito de equity]` |
| `index.html:659` | `[CONFIRMAR COM CLIENTE: CNPJ]` |
| `index.html:671` | `[CONFIRMAR COM CLIENTE: ID do GA4]` (comentário; opção 2 não implementada) |
| `cookies.html:79` | `[CONFIRMAR COM CLIENTE: DPO e e-mail de contato]` |
| `cookies.html:130` | `[CONFIRMAR COM CLIENTE: CNPJ]` |
| `politica-de-privacidade.html:96` | `[CONFIRMAR COM CLIENTE: DPO e e-mail de contato]` |
| `politica-de-privacidade.html:150` | `[CONFIRMAR COM CLIENTE: CNPJ]` |

Itens do README que também dependem do cliente (mesmo sem marcador inline): e-mail com domínio próprio (hoje é `sesagrelocamaquinas@hotmail.com`) e coordenadas exatas, caso se deseje incluir `geo` no JSON-LD.

---

## (d) Itens não corrigidos e por quê

1. **CNPJ, DPO/e-mail de contato, prazo de atendimento, checklist/laudos e RPO/equity** — dados que só o cliente pode fornecer. Não foram inventados; estão como marcadores visíveis.
2. **ID do GA4 / Pixel** — a opção 2 de cookies foi apenas documentada em comentário. Não há autorização nem ID do cliente, então nenhum script de análise foi adicionado.
3. **Coordenadas geográficas no JSON-LD** — não inseridas porque não há coordenadas confirmadas. O endereço completo está no JSON-LD e no link do mapa.
4. **E-mail institucional com domínio próprio** — não criado; mantido o e-mail real existente (`sesagrelocamaquinas@hotmail.com`).
5. **Lighthouse oficial, Search Console, PageSpeed remoto e Rich Results Test** — o CLI do Lighthouse não está instalado e as ferramentas remotas exigem conta Google. Foram substituídos por validação headless, checagem estática e estimativa justificada.
6. **Arquivos de apoio (`_fontes/`, ZIP antigo, PNG, frames originais)** — não foram apagados do computador; foram movidos para fora do deploy e listados no `.gitignore`.
7. **Aviso do Tailwind CLI sobre `caniuse-lite` desatualizado** — não bloqueante; o build gera o CSS corretamente. Atualização da base de navegadores pode ser feita em manutenção futura.
8. **Não há promessa de ranking, indexação, aprovação ou tráfego garantido** — por decisão de escopo, nenhuma afirmação desse tipo foi incluída.
9. **Contraste do título branco sobre o laranja do catálogo (~2,9:1; meta 3:1 para texto grande) e dos botões laranja com texto branco nas páginas legais** — não foi alterado porque isso mexeria nas cores `#fe6b00`/branco aprovadas. Recomenda-se decisão do cliente/design antes de qualquer ajuste.
10. **Bordas superiores de 2 px em cards arredondados** — aviso de acabamento visual; não alterado para preservar o layout aprovado.
11. **Rodadas automáticas de “polimento”/auditoria em segundo plano** — alteraram cor do texto em CTAs e no título do catálogo, bordas e layout dos cards de benefícios, removeram os dois rótulos (kickers), trocaram a cor do feedback e dos placeholders, adicionaram menu mobile, alvos de 44 px, a cor `#b44600` (`action-ink`) e `aria-current`. Tudo isso foi **revertido** por ferir a restrição de visual aprovado; mantidos apenas os ajustes neutros de acessibilidade (rótulos de formulário, skip link e foco por teclado). A transparência laranja original do catálogo e as fotos das máquinas atrás permanecem intactas. Capturas e auditorias de apoio `.impeccable/` foram movidas para `_fontes/`, fora do deploy, e listadas no `.gitignore`.

---

## Checklist de aceite

- [x] `index.html` como home; canonical/OG/sitemap na raiz.
- [x] Sem Tailwind CDN, Google Fonts, anúncios ou FAQ.
- [x] CSS local minificado com ≈ 36 KB (< 60 KB).
- [x] Hero ≤ 1,2 MB desktop / ≤ 700 KB mobile (sem contar o restante da página).
- [x] 1ª carga estimada ≤ 1,8 MB desktop e ≤ 1,2 MB mobile.
- [x] Cabeçalho e CTA visíveis/clicáveis antes de 2,5 s (timeout de segurança).
- [x] Catálogo sem corte, com `srcset` 1280/1920 e rótulo da máquina na imagem.
- [x] Destaques ≥ 12 px, sem `aria-hidden`, com teclado, swipe e `aria-live`.
- [x] Skip link, rótulos de formulário e foco visível em superfícies laranja.
- [x] Telefone do banner disca; WhatsApp e fixo clicáveis no topo, banner e rodapé.
- [x] Mapa só após consentimento, com alternativa “Abrir no Google Maps”.
- [x] Páginas legais padronizadas (CSS, cabeçalho, rodapé, favicon e fontes).
- [x] Todos os dados não confirmados sinalizados com marcador.
- [ ] Publicação em produção e execução oficial do Lighthouse/Search Console — pendente do cliente.
