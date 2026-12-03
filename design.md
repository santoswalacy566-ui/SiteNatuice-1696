# Sorvetes Natuice — Design

Site oficial e painel administrativo da Sorvetes Natuice (Ipiranga, São Paulo). Somente web, responsivo (iPhone, Android, tablet, desktop).

Direção visual: layout, tipografia, cores e espaçamento inspirados na referência enviada (fundo escuro, acento dourado, título em script + sans bold, faixa de atributos, botões circulares de ação, blocos em duas colunas, banner final de chamada). Todo o texto e conteúdo é da Natuice; nada foi copiado da referência. Cores da marca (azul, verde, vermelho, amarelo do logotipo) aparecem como acentos secundários.

## Colors (CSS variables in packages/web/src/web/styles.css, editáveis no painel)

| Token | Hex | Uso |
|---|---|---|
| bg | #0B0B0E | fundo da página |
| surface | #17171D | cards e blocos |
| accent | #F5B301 | dourado: botões primários, títulos de destaque, ícones |
| blue | #1F6FEB | azul da marca, banners e faixas |
| green | #2DBE4E | selo "Aberto", categoria |
| red | #E53935 | categoria, alertas |
| yellow | #FFD400 | categoria, realces |
| text | #FFFFFF | texto principal |

Tokens são aplicados em runtime a partir de `settings.theme` (admin pode trocar cores).

## Typography

- Display script (títulos de impacto): Pacifico
- Títulos: Bricolage Grotesque (700–800)
- Corpo: Nunito Sans (400–700)

Hierarquia por tamanho e peso, line-height generoso.

## Layout & Spacing

- Container máximo 1200px, padding lateral 20px (mobile) a 40px (desktop).
- Seções com 72–96px verticais no desktop, 48px no mobile.
- Cards com raio 20px, borda 1px rgba branca 8%.
- Botões primários: pill dourado com texto escuro. Botões de ação: círculos com contorno dourado.

## Pages

- `/` Início — hero com banner 3D, faixa de destaques, produtos em destaque, promoções, avaliações, funcionamento, endereço, chamada final.
- `/cardapio` Cardápio digital — abas por categoria, cards com foto, nome, descrição, preço (ou "Consulte") e botão de informações.
- `/self-service` Self-service por quilo — passos, acompanhamentos, sobremesas.
- `/historia` História — fundação em 2004, Piracicaba, conceito de venda direta da fábrica.
- `/contato` Localização e contato — mapa Google Maps, rotas, ligar, Instagram, horários.
- `/admin` Painel administrativo — login Google ou email/senha; somente usuários com papel `admin`.

## Key User Flows

1. Visitante chega na home → "Conheça nosso cardápio" → filtra categoria → toca em informações do produto.
2. Visitante → "Como chegar" → botão de rota (Google Maps) ou ligar.
3. Admin entra em `/admin` → edita textos, cores, produtos, preços, promoções, fotos → salvo no banco e refletido no site público.

## Architecture

- API: oRPC em `packages/web/src/api/routes/` (`catalog` público, `admin` restrito por papel).
- Dados: Turso (libSQL) via Drizzle. Conteúdo do site em `site_settings` (JSON), produtos, categorias e promoções em tabelas próprias.
- Auth: Better Auth + Runable managed auth (Google) e email/senha.
- Uploads: Tigris (S3) com URL pública.
