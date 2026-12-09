# DESIGN — SESAGRE (estado implementado)

Documento atualizado em 29/11/2026 para descrever o que realmente está no site.
Valores aprovados: **primário `#011B57`**, **secundário `#fe6b00`**, tipografia
**Montserrat** (títulos) e **Open Sans** (textos). Não alterar sem aprovação.

## Cores

| Uso | Valor | Onde aparece |
| --- | --- | --- |
| Primário / fundo institucional | `#011B57` | cabeçalho, rodapé, formulário, mapa, detalhes do catálogo |
| Secundário / ação | `#fe6b00` | CTA principal, faixa final, detalhes e bordas do catálogo |
| Superfície clara | `#f8fafc` / `#ffffff` | fundo geral e cards |
| Texto | `#111827` / `#334155` | títulos e parágrafos |
| Acento informativo | `#7dd3fc` / `#e0f2fe` | feixe neon e destaques do catálogo |

### Regra do laranja

O laranja `#fe6b00` é cor de **ação e destaque**, não fundo passivo. Aplica-se
a botões, faixas de atenção, bordas superiores dos cards e à faixa do catálogo
(que passou a ser o fundo do carrossel, por decisão aprovada). Não usar como
"wash" amplo e neutro em formulários ou textos longos.

## Tipografia

- **Montserrat** 600/700/800 — títulos, rótulos, botões, números de destaque.
- **Open Sans** 400/600 — parágrafos, listas e textos de apoio.
- Arquivos woff2 (subset latin) em `sesagre3/fonts/`, `font-display: swap`,
  com preload das duas famílias. Nenhuma chamada a Google Fonts.

## Layout e espaçamento

- Container máximo: `1320px`, com margem lateral `2rem` (mobile `1.5rem`).
- Grid principal: 12 colunas em telas grandes; uma coluna no mobile.
- Cantos: `0.5rem` (`lg`) e `0.75rem` (`xl`); círculos apenas em setas e botão flutuante.

## Componentes implementados

### Cabeçalho

Duas faixas: barra superior `#011B57` com telefone, WhatsApp e endereço de
Caruaru; barra branca com logo, navegação e dois CTAs. O cabeçalho é revelado
ao fim da animação do hero, com timeout de segurança de 2500 ms, erro de imagem
e modo `saveData`/`2g` como gatilhos alternativos.

### Hero

Sequência de 22 frames em AVIF com resolução nativa — 1920 px no desktop e
1600 px no mobile (pastas `hd/` e `hd-m/`) — para manter a animação nítida em
telas retina, com fallback WebP 1280/960 (`opt/` e `opt-m/`) quando o navegador
não suporta AVIF. Preload de 6 frames à frente, avanço condicionado à decodificação
e retry único em falha de rede. Poster: `fast_043_1080.webp` (1920 px). O frame
transparente `fast_000.webp` não é usado.

### Benefícios

O bloco “Por Que Grandes Construtoras Escolhem a SESAGRE / Construído Para Obras
Pesadas e Contínuas” fica logo abaixo do hero, com os quatro cards e a âncora
`#about-us`.

### Catálogo

Carrossel de 6 máquinas com setas, teclado (←/→) e swipe. Imagem com
`aspect-[1920/1072]`, `srcset` 1280/1920 e nome da máquina dentro da imagem,
no canto superior direito. O fundo laranja da seção mantém a transparência
original: gradiente `rgba(254,107,0,.78)` sobre a foto da máquina, com
opacidade `0.62` — as imagens das máquinas ficam atrás do laranja. O caminho
de `--catalog-bg` é relativo ao CSS (`../catalog/...`) e a variável é
atualizada a cada slide. Destaques com feixe neon de 2 px e contorno animado;
fonte mínima de 12 px e, no mobile, bloco abaixo da imagem. No topo da seção
há uma linha azul `#011B57` de 12 px, na mesma cor da barra do cabeçalho.

### Formulário de orçamento

Campos: equipamento, CEP/local da obra, data de início, período, nome e telefone
com máscara `(81) 99999-9999`. Envio via WhatsApp com fallback visível caso o
pop-up seja bloqueado. `min` da data definido para o dia atual.

### Localização

Bloco com endereço, horários (seg–sex 08h–18h; sáb 08h–12h), telefone, e-mail e
mapa. O iframe do Google Maps só é carregado após consentimento; há link direto
"Abrir no Google Maps".

### Rodapé

Fundo `#011B57`, logo alinhada à esquerda, grupos de links de máquinas, pátio,
links legais, razão social, CNPJ (aguardando confirmação) e telefone/WhatsApp.

### Páginas legais

`cookies.html` e `politica-de-privacidade.html` compartilham o mesmo CSS
compilado, cabeçalho, rodapé, favicon e fontes locais. Textos revisados para
descrever apenas cookies essenciais.

O aviso na home continua fixo na parte inferior, mas é limitado a 280 px/42vh e
abre espaço extra no fim da página enquanto está visível. Assim o mapa e o botão
“Solicitar Visita ao Pátio” não ficam encobertos nem cortados no celular.

## Futuro (não implementado)

Itens que apareciam em versões antigas do design system e **não** devem ser
considerados parte do site atual: cards com preço diário/semanal/mensal, badges
"AVAILABLE NOW"/"IN MAINTENANCE"/"TIER 4", gauges de telemetria, portal do
cliente com API e integrações de medição (GA4/Pixel). Se forem aprovados no
futuro, devem entrar nesta seção com documentação própria e marcadores de
confirmação de dados.
