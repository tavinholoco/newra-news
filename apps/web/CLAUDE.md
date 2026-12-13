# Frontend — Next.js

## Arquitetura
- Next.js 14+ com App Router
- Tailwind CSS + shadcn/ui para componentes
- TanStack Query para data fetching client-side
- **i18n com next-intl v3 (roteamento por prefixo)** — URLs `/pt-BR/...` e
  `/en/...` (`localePrefix: 'always'`); o middleware redireciona URLs sem
  prefixo para o locale negociado (cookie `NEXT_LOCALE` → accept-language →
  default `pt-BR`); `i18n/request.ts` resolve o locale do segmento `[locale]`,
  `messages/{pt-BR,en}.json` têm as strings; server components usam
  `getTranslations`/`setRequestLocale`, client components usam
  `useTranslations`/`useLocale`; navegação via `@/i18n/navigation` (Link/
  `usePathname`/`useRouter` aplicam o prefixo automaticamente)
- **Renderização estática + ISR por idioma** — com `generateStaticParams` +
  `setRequestLocale`, cada página é SSG para pt-BR e en. **O `revalidate` é
  de um dia (sete na `/news/[id]`) desde 01/10/2026, e é rede de segurança**:
  toda regeneração chama a API do Render, que dorme sem tráfego e cobra hora
  ligada — com 3600 nas listagens e 900 no news sitemap, setembro fechou em
  753 h de 750. Quem mantém as páginas frescas é o cron diário
  (`lib/daily-revalidation.ts`); `tests/lib/daily-revalidation.test.ts`
  reprova `revalidate` abaixo de 86400 em qualquer arquivo de `app/`
- **A saída da ISR tem de ser determinística, e o `now` do next-intl está
  fixo por isso** (`STATIC_NOW` em `lib/i18n.ts`, devolvido por
  `i18n/request.ts`). A Vercel mede ISR Write em unidades de 8 KB e **só
  cobra quando o conteúdo mudou**; o `NextIntlClientProvider` serializa `now`
  no payload RSC e o padrão é `new Date()` por requisição — então nenhuma
  regeneração era igual à anterior, e as três listagens de hora em hora nos
  dois idiomas custavam ~5.100 unidades/dia (item 82 do `docs/progress.md`).
  **Nada lê esse relógio** (`useNow`, `getNow`, `relativeTime`) e a guarda
  `tests/lib/isr-determinism.test.ts` mantém assim; quem precisar de "agora"
  lê no cliente, num efeito. Não passe `now=` ao provider do layout
- **Restrição importante** — o `app/layout.tsx` raiz é pass-through (sem
  `<html>`) e **importa o `globals.css`, que mora só ali**; **não criar
  `loading.tsx`/`error.tsx` na raiz** (seus boundaries caem fora do `<html>` e
  quebram a hidratação — ``Only one element on document allowed``). Eles vivem
  em `app/[locale]/`; o `not-found.tsx` raiz renderiza `<html>`/`<body>` e
  `ThemeInit` próprios (fora de qualquer layout de idioma) — e **é ele que
  atende todo endereço errado**, inclusive os com prefixo de idioma, porque
  caminho sem arquivo de rota não cai dentro de `[locale]`. **A exceção
  sancionada é o `app/global-error.tsx`** (Fase 7b do plano de
  observabilidade): é o boundary do crash no layout de idioma, renderiza o
  próprio `<html>`/`<body>` com o `not-found.tsx` de modelo — **menos o
  `<ThemeInit />`**, que é `<script>` inline e não executa quando é o React
  quem o insere num client component (armadilha 40); lá o tema é
  `applyStoredTheme()` num `useEffect`, e as strings saem dos JSONs lidos
  direto, no idioma do pathname (`useTranslations` sem provider lança dentro
  do boundary; uma cópia fixa das frases derivaria dos JSONs em silêncio).
  **E o estilo é um `<style>` próprio, não o `globals.css`**: o boundary
  raiz **substitui** o layout raiz, e é a ele que o Next prende o chunk do
  CSS — o `import` repetido era deduplicado, e em build de produção a tela
  saía sem folha nenhuma, em Times New Roman e branca com a classe `dark`
  aplicada (Fase 12 do plano, A5.12; o `global-error` só existe em
  produção — em dev entra o overlay). As cores são os tokens **resolvidos**
  num `THEME`, com guarda na `state-matrix` contra o `tokens.css`
- **Revalidação on-demand** — o cron do `vercel.json`
  (`app/api/cron/daily-news`, 11:00 UTC) espera o run do dia fechar
  (`settleRun`: `GET /api/jobs/:id` de 10 em 10 s, até 85 s,
  `maxDuration = 290`, repetindo o 429 da borda do Render) e, no `SUCCESS`,
  **invalida o conjunto do dia e pede ele mesmo cada página**, conferindo que
  ela traz o run (13.12 do plano de observabilidade, 07/10/2026 — abaixo).
  Não custa hora do Render: o run mantém a API acordada. **E faz o mesmo
  quando não foi ele quem disparou** (02/10/2026): o cron interno da API
  (`CRON_SCHEDULE`, 08:20 de São Paulo = 11:20 UTC desde 11/11/2026 — fora
  do topo da hora, onde a Gemini dava 503) dispara sozinho quando a
  instância está acordada, e o cron da Vercel (que no Hobby chega em
  qualquer momento da hora 11 — medido ~11:30) encontra o run com
  `already-succeeded-today` (invalida e pede na hora) ou `already-running`
  (espera o mesmo run). Antes só o `started` invalidava, e a Home ficou o dia
  inteiro no HTML do build da véspera com o briefing novo no banco. **Um cron
  só**: um segundo (`/api/cron/refresh`) derrubou o deploy em 01/10/2026 — o
  Hobby limita os crons —, e há guarda.
- **`revalidatePath` num route handler só vale quando o handler retorna** —
  lido no `next@14.2.35` (13.12, com guarda em
  `tests/lib/daily-revalidation.test.ts`, "a premissa do Next"): a chamada só
  anota a tag; o Next a aplica depois, no `waitUntil` da invocação. Até
  07/10/2026 o cron chamava `revalidateDailyContent()` no aceite e de novo no
  `SUCCESS`, e isto aqui dizia "duas vezes" — **era uma, no fim** (a tag
  repetida nem entra de novo). Por isso a invalidação do `SUCCESS` vai pela
  rota irmã **`/api/cron/daily-news/revalidate`** (mesmo `CRON_SECRET`; só
  caminhos do conjunto; não é cron): ela retorna, a tag é aplicada, e só então
  o cron pede as páginas de `dailyPages` (Home primeiro; onze desde o 13.7,
  com a sonda do login no fim). **Página sem a
  marca do run** (o link do briefing do dia; o `#article` do JSON-LD na
  `/article/[date]`, porque a data sozinha está no payload até da "não
  encontrada"; um `createdAt` do dia na `/news`; a sonda do login **aceita**
  hoje) **é invalidada de novo e
  pedida de novo** — a regeneração que falha consome a invalidação, e a Vercel
  mantém o documento velho até o `revalidate` vencer (a Home `/pt-BR` em 07/10).
  Até três rodadas, no que sobra do `maxDuration`; ao desistir, o cron anota a
  invalidação em processo **só dos padrões velhos** (o comportamento de antes)
  e escreve `cron.daily-news.warm` com status e `x-vercel-cache` de cada um.
  **O botão da `/admin` e os desfechos sem `SUCCESS` continuam anotando em
  processo**, sem pedir página nenhuma
  O conjunto é Home, `/news`, `/article`, `/article/[date]` (cada uma com
  `'page'`), os dois sitemaps e a sonda do login `/api/health/auth` (13.7 do
  plano: um route handler guardado pela ISR por um dia, que assina um token
  `health-probe` e pergunta à API se ela aceita a assinatura da Vercel; o
  Heartbeat lê o resultado) — **nunca `('/[locale]', 'layout')`**, que
  levava as milhares de `/news/[id]` junto e fazia cada uma acordar a API no
  próximo robô. A porta é `isCronAuthorized` (`lib/cron-auth.ts`):
  `CRON_SECRET` ausente fecha, em vez de aceitar `Bearer undefined`.
  **Gotcha:** o cache do Next grava as tags com o
  padrão literal da rota (`_N_T_/[locale]/layout`), então revalidar por
  caminho resolvido (`/pt-BR`, `/en`) **não invalida nada** — use sempre o
  padrão `/[...]`

## i18n (regras rápidas)
- Toda string de UI deve sair de `messages/{locale}.json` (nunca hardcoded)
- Componentes importados por client components **devem** ser `'use client'` e
  usar `useTranslations` (nunca `getTranslations`, que é server-only)
- Datas/números: passar o locale para `formatDate`/`formatArticleDate`/
  `formatCount` via `toDateFormatLocale()` de `lib/i18n.ts`
- Adicionar/renomear chaves exige atualizar **os dois** JSONs — o teste
  `tests/lib/i18n-messages.test.ts` falha se houver divergência
- **O navegador só recebe os namespaces que um componente cliente de página
  pública lê** (`PUBLIC_CLIENT_NAMESPACES` em `lib/i18n.ts`, item 102 do
  `docs/progress.md`): o provider do layout serializa as mensagens no RSC e no
  HTML de toda página da ISR, e o dicionário inteiro eram 31 KB nas duas
  pontas. **Componente cliente público lendo namespace novo entra na lista** —
  senão a página imprime `ns.chave`; `tests/lib/client-messages.test.ts`
  deriva a lista pelo parser e reprova nas duas direções. `/admin`, `/account`
  e `/favorites` recebem o dicionário inteiro pelo `FullMessagesProvider`
  (`components/i18n/`), só em segmento `force-dynamic`; **um provider
  aninhado substitui as mensagens do de fora, não soma**. Componente de
  `components/{admin,dashboard,account}` usado fora delas pede o provider na
  tela que o usa (é o caso da `/favorites` com a `AccountNav`)
- **Chave que ninguém lê também falha o teste.** Reescrever uma tela leva o
  `t('...')` embora e deixa a string para trás; a Fase 5 achou sete de uma vez.
  Namespaces resolvidos dinamicamente (`categories`, `categoryDescriptions`,
  `newsPeriod`, `newsSort`) e `metadata` estão isentos — os filhos deste último
  são namespaces, não chaves
- **O teste tira só o *primeiro* segmento da chave para procurar no código.**
  Então `useTranslations('account.preferences')` + `t('save')` faz
  `account.preferences.save` parecer órfã: o que ele procura é
  `'preferences.save'`. Namespace aninhado, portanto, não: pegue o de primeiro
  nível e escreva a chave com ponto (`useTranslations('account')` +
  `t('preferences.save')`)
- **Chave montada em runtime também parece órfã** — interpolar o nome dentro do
  `t(...)` não deixa o literal escrito em lugar nenhum. Use um mapa com as
  chaves por extenso (`THEME_LABEL` em `account/preferences-form.tsx`)

## Padrões
- Componentes em components/ organizados por domínio
- shadcn/ui em components/ui/ (não modificar diretamente)
- Hooks customizados em lib/queries.ts (TanStack Query)
- Client HTTP configurado em lib/api.ts
- Utilitários em lib/utils.ts

## Shell (Fase 2)

O topo são **três linhas** (§10 do plano), compostas em `layout/header.tsx`:

| Componente | Linha | Papel |
|---|---|---|
| `top-bar` | 1 | data, edição, newsletter, idioma, tema, sessão — some no mobile |
| `masthead` | 2 | marca, navegação secundária, busca; no mobile é o header compacto |
| `editorial-nav` | 3 | faixa de assuntos, em todas as telas, scroll horizontal no mobile |
| `mobile-nav` | — | painel do header compacto; **não** repete as categorias (§10) |

Regras que não são óbvias no código:

- **Ninguém sabe a altura do header.** O `<main>` cresce por `flex-1` dentro de
  um `<body>` em coluna, e o menu mobile se ancora por `absolute top-full`. Não
  reintroduza `h-16`/`top-16`/`calc(100vh-…)` — era assim antes, e um masthead
  de três linhas quebrava os três de uma vez.
- **`editorial-nav` ≠ `category-nav`.** Este é navegação e leva a
  `/news?category=X`; o `category-nav` (Fase 4) é o filtro do acervo dentro de
  `/news`, com estado selecionado e contagem. São componentes diferentes de
  propósito: um sublinha, o outro preenche.
- **O `MastheadSearch` submete para `/news?search=…` e descarta os demais
  filtros.** É busca nova a partir do shell, não refinamento da tela — quem
  refina usa o campo da própria `/news`.
- **Componentes do shell aparecem duas vezes** (desktop e dentro do menu). Se
  algum precisar de `id`, use `useId()`.
- **O skip link é o primeiro filho dentro dos providers**, e aponta para
  `main#conteudo`. Ele se desloca por `top` negativo, não pelo par `sr-only` /
  `focus:not-sr-only`: aquele par põe duas utilities de mesma especificidade
  disputando `position`/`width`/`height`, decidido pela ordem no CSS gerado.
  Com `top`, o `:focus` vence por especificidade.
- **`Logo`** tem a marca em SVG inline com `currentColor` — é o que a deixa
  herdar a cor no rodapé escuro, coisa que um `<img>` não faz. O wordmark é
  texto (§40.3-A); trocar pelo lockup desenhado é substituir um `<span>` ali
  dentro e em mais lugar nenhum.

## Acervo — `/news` (Fase 4)

O estado da tela **mora na URL**, não em `useState`. `lib/news-filters.ts` é a
parte pura (ler, escrever, contar filtros ativos, resolver o período em data) e
`lib/use-news-filters.ts` é o hook que navega.

| Peça | Papel |
|---|---|
| `news-archive-header` | `h1` + descrição curta, genérica ou da categoria |
| `news-search` | campo, debounce e histórico local |
| `category-nav` | pílulas com estado e contagem |
| `news-filter-bar` | fonte, período, ordem e "limpar filtros" |
| `news-list` | hero + lista, compondo os cards editoriais |
| `news-pagination` · `news-empty-state` · `news-list-skeleton` | os três estados da lista |

Regras que não são óbvias no código:

- **Escolha escreve com `push`; a busca, com `replace`.** Cada clique é uma
  decisão que o botão Voltar deve desfazer. A busca é debounced e escreveria uma
  entrada de histórico por pausa de digitação.
- **Qualquer filtro zera a página.** Ficar na página 7 de uma busca que agora
  tem duas devolve uma tela vazia que parece defeito.
- **Valor desconhecido na URL cai no default em silêncio.** A query string é
  editável por qualquer um: `?category=BANANA` mostra o acervo, não uma tela
  quebrada.
- **`/news` limpa tem de ser `/news`.** `writeNewsFilters` omite tudo que é
  default — é a URL que a `editorial-nav` aponta e a que entra no sitemap.
- **O período viaja como rótulo (`?period=7d`) e vira data na consulta,
  ancorada na meia-noite UTC.** Ancorado no instante, o `from` mudaria a cada
  render — e ele entra na chave do TanStack Query e na URL da API.
- **A contagem da pílula é o que o clique dela devolve.** As facetas ignoram a
  própria dimensão, e a pílula "Todas" soma as facetas de categoria. **Não use
  um total do recorte ali** — foi o defeito que a revisão da Fase 4 achou. Pela
  mesma razão, **"somente salvos" desliga a contagem** (`showCounts={false}` na
  `category-nav` e na `news-filter-bar`): as facetas contam o acervo, e ali a
  lista vem de outra fonte.
- **"Somente salvos" troca a fonte de dados, não o `where`.** O acervo é público
  e cacheável; a lista de salvos é por usuário e vem de `/api/favorites`, que
  aceita as mesmas dimensões. As duas consultas nunca correm juntas — `enabled`
  desliga a que não está valendo. E ele **não** entra em `toApiFilters`: a rota
  pública não sabe quem está pedindo.
- **`?saved=1` sem sessão mostra o acervo.** Mesma regra de `?category=BANANA`:
  valor que a tela não consegue honrar cai no default em silêncio.
- **O `Suspense` da página repete o `NewsArchiveHeader` no fallback.** A rota é
  estática: sem isso o HTML pré-renderizado sairia com um retângulo cinza no
  lugar do `h1`.
- **O histórico de busca é `localStorage`**, e toda leitura é defensiva —
  `localStorage` lança em modo privativo e o conteúdo é editável à mão.
  Histórico corrompido volta vazio e nunca derruba a busca.
- **`newsToStory` (`lib/story.ts`) é a ponte** entre o `News` que `/api/news`
  devolve e o `EditorialStory` que os cards falam. É a contraparte de
  `toEditorialStory` do backend, com a mesma regra de tempo de leitura.

## Telas de leitura (Fase 5)

São **três**, e as diferenças entre elas não são cosméticas.

| Tela | O texto é | Tem `ai-disclosure` | Tem `source-list` | Tem `related-stories` |
|---|---|---|---|---|
| `/news/[id]` | de uma redação, coletado por RSS | **não** | não (a fonte é uma só, e cabe na metadata) | sim |
| `/article/[date]` | escrito por um modelo | **sim** | sim (quinze fontes) | não (as relacionadas *são* as fontes) |
| `/article` | — | — | — | — |

Regras que não são óbvias no código:

- **Transparência de IA só no briefing.** A notícia foi escrita por uma redação;
  carimbá-la como produzida por IA mentiria na direção que mais custa aqui. O
  que ela declara é a outra coisa — que o texto é do veículo.
- **`source-list` leva ao `sourceUrl` externo, nunca a `/news/[id]`.** `newsId`
  é ponteiro fraco: o cleanup apaga `News` aos 30 dias e o briefing vive 90.
- **Ter `content` não é ter corpo.** A tela deduplica o parágrafo de abertura
  contra o dek exibido acima, e em 23,2% do acervo o que sobrava era nada — o
  rótulo "Trecho" sobre uma caixa vazia. Quem decide é `hasReadableBody`, sobre
  os **blocos**, nunca sobre o campo.
- **O dek pode ser prefixo do corpo, e o corte só vale em fronteira de frase.**
  Quando o feed manda a matéria num parágrafo só, a ingestão corta o dek no
  último fim de frase que cabe em 320 caracteres — então o corpo **começa** com
  ele. Cortar um dek que para no meio de uma oração deixaria a matéria abrindo
  por "com um panorama complexo".
- **`parseArticleBody` tira tag antes de classificar a linha, e não é
  redundância.** A limpeza é da ingestão, mas a etapa 8.5 roda uma vez por dia;
  esta linha cobre a janela até lá, e o dia em que um veículo novo inventar um
  formato. Sem ela, o React escapa a tag e ela aparece **como texto**.
- **`article-body` não é renderizador de Markdown, e não deve virar um** — mas
  **entende o que o modelo escreve, e essa lista é medida.** Recontada em
  25/08/2026 sobre os 89 briefings retidos: **60% usam `**negrito**`, 42% `###`,
  29% `##`, 20% `---`, 8% listas e 3% `*ênfase*`** — a nota anterior dizia "só
  `###`, sem negrito nem listas", e tinha vencido. Link, tabela, citação, código
  e lista numerada deram **zero** e continuam não reconhecidos, com teste
  afirmando isso. **Medição sobre saída de modelo tem prazo de validade:**
  reconte antes de confiar numa nota dessas.
- **`title` e `summary` do briefing são texto puro, e o corpo não.** Os três
  saem do mesmo Markdown, mas só o corpo passa por renderizador: os outros dois
  vão direto para `<h1>`, `<meta name="description">`, `og:title`, o JSON-LD, o
  sitemap do Google Notícias, os cards e o assunto do e-mail da newsletter.
  Medido em 01/09/2026 nos 88 briefings retidos: **34,1% dos títulos e 21,6%
  dos subtítulos** exibiam marcador de ênfase na tela, e **19,3% dos títulos**
  abriam com `**TÍTULO:**` — o nome do campo impresso como valor. Quem limpa é
  `plainTitle`/`plainSummary` (`lib/markdown-text.ts`), e **a varredura de
  `tests/lib/markdown-text.test.ts` cobra os oito pontos de leitura** — a tela
  seguinte a exibir um desses campos não nasce com asterisco.
- **A deduplicação do corpo usa o dek como chave, então as duas pontas
  precisam concordar sobre o que é ênfase.** Com o dek limpo e o corpo em
  Markdown, `parseArticleBody` deixaria de reconhecer o parágrafo de abertura e
  ele apareceria **duas vezes**. Por isso a comparação normaliza os dois lados
  e o `EMPHASIS` mora em `lib/markdown-text.ts`, não no componente.
- **O nível do subtítulo é relativo, e sai da ordem do documento.** O
  primeiro subtítulo é `h2`; um mais fundo que o anterior é filho dele (um
  nível abaixo, teto `h4`); um igual ou mais raso fecha as seções abertas até
  achar o pai, e sem pai volta a `h2` — nunca por subtração, que daria `h2` e
  `h4` num documento com `##` e `####` e reprovaria `heading-order`. 39% dos
  briefings usam `###` sem nenhum `##`, e ali `###` **é** o `h2`. **Até
  11/11/2026 era o ranking das profundidades presentes**, e o briefing de
  10/11 (Groq) tinha cinco `##` e um `# Síntese` no fim: o `#` virava `h2`, os
  `##` de antes `h3`, e a página saltava do `h1` para um `h3`. O corpo de 10/11
  é fixture (`tests/fixtures/briefing-2026-11-10.ts`).
- **`article-hero` é casca com encaixes**, não um componente com `variant`. As
  duas telas compartilham a composição da §8 e quase nada do conteúdo.
- **A imagem vem depois da metadata** (ordem da §8): numa tela de leitura entra-se
  pelo título e pela procedência, e a imagem antes empurraria o `h1` para fora
  da dobra no mobile.
- **Hero e corpo ficam em `max-w-narrow`; relacionadas e CTA usam o contêiner
  cheio.** Uma grade de quatro colunas dentro de 720px vira quatro tiras.
- **A trilha substituiu o “← voltar”, e não se somou a ele.** Dois controles de
  volta na mesma linha seriam a mesma ação duas vezes. As chaves `news.backTo`
  e `article.backTo` saíram dos dois JSONs junto com o link.
- **As duas telas são `<article>`.** Vieram da auditoria de leitor de tela da
  Fase 7: a tela **é** um artigo e nada dizia isso — era uma pilha de `div` com
  um `h1` no meio. Marcado, o leitor de tela ganha navegação por artigo e o
  `header` do `ArticleHero` vira o cabeçalho **daquele** artigo.
- **`ShareButton` tem um rótulo só para os dois caminhos.** `navigator.share` só
  existe depois da hidratação; trocar o texto a partir dele daria markup
  diferente no servidor e no cliente.

## Páginas
- / → redireciona (307) para /pt-BR ou /en (middleware)
- /[locale]/ → Home editorial (SSG + ISR) — **uma** chamada, `GET /api/home`,
  que já devolve hero, briefing, top stories, trending, categorias e latest sem
  repetir matéria entre blocos. Não montar a Home bloco a bloco
- /[locale]/news → Acervo: busca, filtros e paginação (SSG + ISR; o estado
  vive na query string e a listagem filtrada é CSR)
- /[locale]/news/[id] → Notícia individual (dinâmica) — hero, corpo,
  relacionadas, favoritar e compartilhar
- /[locale]/article → Histórico de briefings, agrupado por mês (o do dia
  marcado); página em estado local, não na URL
- /[locale]/article/[date] → Briefing do dia (dinâmica) — é a tela da
  transparência de IA: declaração, depois a lista de fontes
- /[locale]/newsletter → Landing de aquisição (estática, no sitemap)
- /[locale]/about → Sobre o projeto
- /[locale]/account → Conta: perfil (leitura), atalhos e saída
- /[locale]/account/preferences → Assuntos e tema (grava em `UserPreference`)
- /[locale]/account/newsletter → Inscrição no briefing diário (`Subscriber`)
- /[locale]/favorites → Salvos: notícias e briefings numa lista só
  - o guard de sessão vive em `app/[locale]/account/layout.tsx` e vale para
    todo o segmento; `/favorites` é a exceção fora dele, com o guard próprio
- /[locale]/admin → Painel admin (force-dynamic, noindex, role ADMIN) — a
  **saúde da API agora** (`admin/api-health`: o arco das horas do plano, memória
  e event loop; desde o 13b, **as horas desta API por dia** em
  `admin/uptime-days` e **o formulário da leitura do Billing** em
  `admin/plan-reading-form`), o disparo do pipeline, **a faixa de desfechos de 30 dias com o
  batimento "último briefing há N h"** (`admin/outcome-strip`, Fase 8 do plano
  de observabilidade), **os três painéis de execução** (`admin/pipeline-runs`)
  e a lista de notícias
- /[locale]/admin/metrics → Métricas do pipeline (CSR via proxy `/api/admin/metrics`):
  a linha de KPI com variação, rosquinhas de categoria, provider e ingestão,
  as métricas de produto com a série por dia, **o painel "Fontes"**
  (`dashboard/source-health-panel`, via `/api/admin/sources` — Fase 11 do
  plano de observabilidade) e **os quatro sinais da API**
  (`dashboard/golden-signals`, via `/api/admin/http-metrics`)
- /[locale]/admin/security → **Logs e segurança** (Fase 5 do plano de
  observabilidade, PR 5c): as falhas registradas por fingerprint com busca,
  filtros e colunas ordenáveis (`/api/admin/errors`), a rosquinha de erro por
  categoria, **o painel de portões** (`admin/gates-panel` sobre
  `lib/gate-decisions.ts` — Fase 9 do plano, sem rota nova), **o painel de
  invariantes** (`admin/invariants-panel`, via `/api/admin/invariants` —
  Fase 6 do plano) e a trilha de auditoria (`/api/admin/audit`)
  - o guard de sessão + role vive em `app/[locale]/admin/layout.tsx` e vale
    para todo o segmento — página nova sob `/admin` já nasce protegida
  - **a casca do painel vive no mesmo layout**: contêiner e faixa de abas
    (`components/admin/admin-nav.tsx`), como em `/account`. Tela nova de admin
    entra como aba e herda a casca, em vez de trazer o próprio `max-w-*` e o
    próprio link de canto — eram dois contêineres diferentes até a Fase 12, e a
    largura da página mudava ao trocar de tela
  - **a faixa só é renderizada depois do guard**: oferecer as abas a quem não é
    ADMIN seria anunciar o que a pessoa não pode abrir
  - **o histórico do pipeline é painel dentro da `/admin`, não rota nova**
    (Fase 2 do plano de observabilidade). O §4.1 daquele plano declara três abas
    e não lista uma quarta; a `/admin` já é a aba "está tudo de pé agora?", e
    "o run de ontem falhou?" é exatamente essa pergunta. Rota nova custaria
    linha na matriz de estados, chave nos **dois** arquivos de mensagem e
    `alternatesFor` — o `toHaveLength` de `state-matrix.test.ts` não se moveu
    naquela fase; **quem o moveu, de 15 para 16, foi a `/admin/security` da
    Fase 5**, a única página que o plano inteiro abre
  - **o detalhe de um run é linha expansível, pelo mesmo motivo**: uma `/[id]`
    pediria `loading.tsx`, `error.tsx` e `not-found.tsx`, e a matriz cobraria os
    três. A consulta de eventos só existe para o run que alguém abriu — a linha
    fechada não monta o componente que a dispara
  - **`durationSeconds` é segundo; `formatPipelineDuration` recebe
    milissegundo.** Passar um pelo outro renderiza "45 ms" para um run de 45 s,
    sem erro de tipo e sem aviso. Quem formata o run é `formatRunDuration`, e há
    asserção sobre isso em `tests/components/pipeline-runs.test.tsx`
  - **a tela fala em desfecho, não em `status`** (Fase 8): `outcome` é o que a
    API deriva dos `WARN` do run (`SUCCESS` · `SUCCESS_DEGRADED` · `FAILED`,
    `null` em `RUNNING`), e `degradedBy` diz qual etapa — "Degradado pelas
    etapas 6 e 7.5" (`formatList`, `Intl.ListFormat`, que pediu `ES2021.Intl`
    no `lib` do tsconfig). As chaves de mensagem por desfecho estão por extenso
    em `OUTCOME_MESSAGE_KEY` (`admin/outcome-strip`), porque chave montada em
    runtime parece órfã
  - **`NEVER_RAN` é derivado aqui, não na API** (`lib/outcome-days.ts`,
    `outcomeByDay`): a API lista o que existe e não sabe emitir ausência. Um
    quadrado por dia **UTC** (`startedAt.slice(0, 10)`, nunca o fuso do
    navegador — a armadilha do `Article.date`), o último run a começar
    representa o dia, e `fillCalendarDays` põe o vazado onde não houve run. A
    consulta pede `since: 30, limit: 100` (`usePipelineRuns`) para a faixa e a
    lista saírem de **uma** requisição; a lista corta em 20
    (`PIPELINE_RUNS_SHOWN`, **no componente** — no `queries.ts` seria mais uma
    chave que o `vi.mock('@/lib/queries')` das suítes esquece)
  - **o batimento mede do último run que produziu briefing** (`lastBriefingRun`),
    não de `runs[0]`: se o de hoje falhou, o briefing no ar é o de ontem.
    Acima de `BRIEFING_OVERDUE_MS` (24 h) ganha "atrasado" e tom de perigo. O
    relógio é lido no render pela regra do `PlanPaceLine` — client component
    sobre dado de consulta, sem HTML de servidor com que divergir
  - **na faixa, a forma carrega o estado junto com a cor**: o degradado é
    contorno laranja com miolo fraco, não laranja cheio — no tema escuro
    `ember-500` e `danger-400` eram a mesma cor a olho num quadrado de 20 px,
    e só a captura no escuro viu (armadilha 35 do plano). Verde cheio é
    sucesso, vermelho cheio é falha, vazado neutro é "não rodou", cinza cheio
    é "rodando"
  - **o gatilho da §12 é medido, não contado** (`degradedStreak`, pós-merge da
    Fase 8): runs seguidos degradados pela mesma etapa — um dia sem run não
    quebra a sequência (não diz que o provedor voltou), o run de hoje ainda
    `RUNNING` não conta. A linha "Degradado pela etapa 6 há 3 execuções
    seguidas" só existe a partir de `DEGRADED_STREAK_TRIGGER`
  - **`withOutcome` em `lib/api.ts` preenche `outcome`/`degradedBy` quando a
    API não os manda** — o preview da `dev` fala com a API de **produção**,
    que só ganha a Fase 8 na promoção, e na promoção o web pode subir antes
    da API; sem o fill, `run.degradedBy.length` derrubava a `/admin` do
    preview (armadilha 37 do plano). O `status` vira o desfecho, e não `null`,
    que a faixa leria como `RUNNING`. **Toda fase que acrescentar campo que a
    tela lê passa por aqui, ou desenha "indisponível" sobre a ausência**
  - **sem `refetchInterval` nesta área.** Aba de admin com polling é tráfego
    constante contra um plano que cobra tempo ligado — o free do Render dá
    750 h/mês, e a API já foi suspensa uma vez por isso. O pipeline roda uma vez
    por dia; recarregar a página é o gesto certo
  - **os gráficos são SVG inline, sem biblioteca** (§4.3 do plano de
    observabilidade): `dashboard/donut-chart` (rosquinha, `stroke-dasharray`
    num `<circle>`, fatia única em 100% desenhada como círculo sem recorte —
    armadilha 15), `dashboard/series-bars` (barras **na ordem dada**, para o
    `byDay`; o `CategoryBars` ordena por valor e é para isso que existe) e
    `dashboard/saturation-arc` (o arco de três quartos). As cinco cores vêm de
    `dashboard/chart-colors.ts`, nas duas formas (`bg-*` e `stroke-*`) — o
    Tailwind só emite a utility que encontra escrita. **Da sexta fatia em
    diante a cor repete esmaecida** (`opacity-60`): são cinco cores para até
    oito categorias, e a primeira captura pôs Mundo e Saúde no mesmo vermelho.
    A legenda tem largura máxima, senão o valor vai parar a 1.600 px do rótulo
  - **a série por dia preenche a janela** (`lib/series.ts`,
    `fillCalendarDays`): a API só devolve os dias com evento, e um dia numa
    janela de 30 virava uma barra de largura inteira — o eixo do tempo só
    existe se cada dia de calendário tem o seu lugar, com zero onde não houve
    nada
  - **`saturation.plan` nulo desenha "Indisponível", nunca zero.** É a única
    medida que sai do banco, e zero diria que o mês está folgado justamente
    quando não há como saber. O acento do arco segue `lib/saturation.ts`:
    neutro até 80%, laranja de atenção até o teto, vermelho de estado depois —
    e a linha do **ritmo do mês** (`planPace`) é o número que teria avisado
    antes de 29/08: `hoursUsed / horas decorridas × horas do mês`, calada
    antes de 24 h de amostra (armadilha 24)
  - **o arco é do workspace quando há leitura do Billing, e desta API quando
    não há — e o nome diz qual** (Fase 13 do plano, 13b). As 750 h são do
    workspace, que o `NetsheetEngine` divide; o Render não tem API de
    cobrança, então o dono digita o total do Billing na `/admin`
    (`POST /api/admin/plan-hours`) e a API guarda as horas dela no mesmo
    instante. **A conta mora toda em `lib/saturation.ts`**: a parte dos
    outros na leitura, o ritmo deles (calado se a leitura tem menos de 24 h
    de mês antes dela), a estimativa de agora com "~" (esta API medida, os
    outros no ritmo da leitura) e a projeção somando os dois ritmos. O teto
    é sempre `plan.limitHours` — **nenhum `750` numérico em `lib/`,
    `components/` ou `app/`**, com guarda pelo parser. `parseHoursInput`
    aceita `124,27`: a API recebe número e recusa texto
  - **as horas desta API por dia (13.9) usam a `SeriesBars` com `scaleMax` de
    24 h e a linha dos 10 h** — com a escala da série, nove dias de 9 h eram
    nove barras cheias e a tela não dizia se 9 h é muito (a captura do 13b
    achou). O gatilho é `robotStreak` ≥ 2: dias **inteiros** seguidos acima
    de 10 h terminando ontem — hoje é parcial e não entra
  - **`workspaceReading` e `uptimeByDay` passam por `workspaceReadingOf` e
    `uptimeByDayOf`** (armadilha 37): a API de produção não os manda até a
    promoção, e ausente é "sem leitura" e "sem série" — nunca uma série vazia
    que leria como "dormiu duas semanas"
  - **a variação do KPI é de `lib/kpi.ts`, e `null` é cartão sem chip.**
    `kpiDelta` só responde com linha de base honesta; a taxa de sucesso de 7 d
    não tem par no contrato de 30 d (`lastMonth` não diz quantos dias têm
    linha), e por isso é o único dos quatro cartões sem chip — decidido no 5c
    contra o que a §9 pedia, com o motivo no cabeçalho do `dashboard-client`
  - **a tabela de eventos de segurança e a lista de erros por fingerprint são
    uma tabela só** (`admin/error-groups-table`): o dado é o mesmo — os
    eventos da §3.2 nascem como `AppError` com categoria `authorization` e
    vivem no `ErrorEvent`. Duas tabelas sobre as mesmas linhas seriam as duas
    caixas vermelhas da Fase 2 em outra forma; o filtro por categoria é o que
    separa uma leitura da outra
  - **o painel "Fontes" da `/admin/metrics` é derivação sobre a série crua**
    (Fase 11 do plano, PR 11c — `dashboard/source-health-panel` sobre
    `lib/source-days.ts`, o `outcome-days.ts` desta série). A API devolve,
    por fonte, **só os dias com linha**; tudo o mais nasce aqui: o dia **"não
    tentada"** pela ausência (a fonte removida de `rss-sources.ts`, o dia sem
    run, o run que morreu antes da etapa 4 — não é falha da fonte, e as duas
    pedem ações opostas), as médias de 7 e 30 dias **sobre os dias tentados**
    (contar o dia em que o pipeline não rodou como zero penalizaria a fonte
    pela falha da API; `FAILED` e `EMPTY` contam zero, porque ali a fonte foi
    perguntada), a sequência de falhas que **um dia sem linha não quebra**
    (ninguém perguntou — a regra do `degradedStreak`), e os dois gatilhos da
    §15 — `FAILED_STREAK_TRIGGER` (3 dias) e `WITHERING_RATIO` (`kept` de 7 d
    abaixo de 30 % do de 30). As médias se calam abaixo de `MIN_RECENT_SAMPLE`
    / `MIN_WINDOW_SAMPLE` (armadilha 24: `NaN` compara `false`), e a variação
    é o `kpiDelta` de sempre — célula vazia sem linha de base, nunca um chip
    inventado
  - **a faixa por fonte e a do run são a mesma casca, `admin/day-strip`**
    (extraída da `OutcomeStrip` na Fase 11): trinta `<li>` de largura fluida,
    `sr-only` + `title`, pontas e legenda opcionais. Cada série mapeia o
    próprio conjunto de estados para `{ fill, label }`, e a forma carrega o
    estado (armadilha 35): na faixa por fonte `OK` é verde cheio, `FAILED`
    vermelho cheio, `EMPTY` **cinza cheio** (a fonte foi perguntada e não
    tinha nada) e `NOT_ATTEMPTED` **vazado** (ninguém perguntou) — dois
    cinzas, duas formas. Numa tabela com treze faixas a legenda mora **fora**,
    uma vez, e a faixa é `compact`
  - **a segunda tabela ordenável do admin extraiu o cabeçalho** —
    `admin/sortable-header` (`useSort`, `sortBy`, `SortableHeader`), que a
    tabela de falhas do 5c passou a usar. O gesto é o da referência: clicar
    na coluna ativa inverte; noutra, ativa **descendente**. `null` ("sem
    amostra") ordena por último nas duas direções
  - **"Outras" fica por último na rosquinha de contribuição**, com
    `keepOrder`: as fatias já vêm por `kept` decrescente e a cauda somada
    (da oitava fonte em diante, o limite da §4.3) vai ao fim — reordenada por
    valor, a cauda de 22 % saía **em primeiro**, acima da própria NewsData.
    E a legenda do centro é uma palavra (`novas`): "novas em 30 d" cortava
    nas bordas do anel. Os dois achados da captura, sem sintoma de código —
    quarta fase seguida
  - **a rota `/api/admin/sources` é nova, e o preview da `dev` lê a API de
    produção** (armadilha 37): até a promoção ela responde 404 ali, o
    `proxyToApi` repassa o status, `fetchWebApi` lança, e o painel desenha
    "indisponível" sobre o `isError` — nunca a aba inteira quebrada. Não há
    campo a preencher na fronteira porque a resposta inteira é nova; o
    `DashboardClient` faz **três** consultas agora, e o mock de `fetch` da
    suíte dele roteia pela URL — um corpo só para as três derrubou a suíte
    lendo `sources.map` de um `DashboardMetrics`
  - **o painel de invariantes tem três estados que não são o mesmo** (Fase 6
    do plano, `admin/invariants-panel` sobre `/api/admin/invariants`):
    `isError` é "indisponível" (rota nova, armadilha 37 — 404 da API de
    produção até a promoção); `data: null` é "nenhuma verificação ainda" (a
    API responde `null` antes do primeiro run com a etapa 9.5); e o relatório
    é a tabela com as **doze** linhas, na ordem da API. A API lê o **último
    evento da 9.5** e nunca roda a suíte por pedido da tela — não há janela a
    escolher, e não há `refetchInterval`. Por linha, três estados e **a forma
    carrega o estado** (armadilha 35): `OK` ponto verde cheio, `VIOLATED`
    vermelho cheio, `ERROR` — a pergunta que não pôde ser feita, não uma
    resposta — contorno laranja **tracejado**. `measure` diz como formatar as
    duas colunas: `count` é número contra número (`= 7`); `oldest` é o
    instante mais antigo contra o admitido (`≥ 16 de ago.`), e `null` é "—"
    (tabela vazia), nunca zero. Os rótulos por id estão por extenso em
    `CHECK_KEY`, porque chave montada em runtime parece órfã; a tabela tem
    `aria-label` — é a segunda tabela da aba, e um `getByRole('table')` sem
    nome acharia duas (a suíte da aba deixa o painel em `null` por padrão)
  - **o painel "Portões" é derivação sobre duas consultas que já existiam**
    (Fase 9 do plano, §13.3 — `admin/gates-panel` sobre
    `lib/gate-decisions.ts`): os grupos de `PIPELINE_GATE_BLOCKED` do
    `useErrorSummary('7d')` (o motivo está no `route`,
    `stage-6.5:unanchored-url`) e a listagem de runs do `usePipelineRuns`.
    Aprovação = 1 − bloqueios que falharam o dia / runs **fechados** da
    janela — `null` (um traço) sem run, porque a taxa de zero runs não é
    100 %; o bloqueio de qualidade que o Groq recuperou (`WARN`) conta na
    rosquinha e não na taxa. Os dois gatilhos do §16 saem como alerta
    (`role='status'`): a taxa abaixo de 90 %, e **qualquer** bloqueio por
    URL no briefing (`copied-url` ou `unanchored-url` — as duas são
    segurança desde o pós-merge da Fase 9), em vermelho. Os rótulos por motivo estão por extenso
    em `GATE_CHECK_KEY`, e `tests/lib/gate-checks.test.ts` deriva o
    conjunto dos dois tuples da API — check novo lá reprova aqui. Antes da
    promoção a API de produção não grava o código: o painel lê 100 % com a
    rosquinha vazia, que é o estado certo, não "indisponível". O painel
    pede sempre a janela de 7 d — a suíte da aba deixou de olhar a "última"
    chamada do `useErrorSummary` e passou a olhar a primeira de cada render
  - **`sr-only` dentro de um contêiner que rola escapa dele** (armadilha 44
    do plano, achada pela captura da Fase 9): `sr-only` é `position:
    absolute`, e sem um ancestral posicionado o bloco de contenção é o
    documento — os "Id da requisição:" da tabela de falhas pousavam em
    x = 853 numa viewport de 375, e a página inteira rolava na horizontal
    sempre que a janela de 24 h tinha linha. Todo contêiner `overflow-x-auto`
    com `sr-only` dentro é `relative` (tabela de falhas, de fontes, de
    invariantes), e **o `admin:capture` mede `scrollWidth` contra a viewport
    e reprova a foto mais larga** — a foto `fullPage` só alargava a imagem, e
    ninguém media a imagem
  - **`tests/lib/admin-surface.test.ts` cobra `requireRole: 'ADMIN'` de todo
    handler sob `app/api/admin/**`**, pelo parser, com um mapa de exceções em
    que o `run-pipeline` é a única entrada (reentra no cron com `CRON_SECRET`)
  - **as duas listas escritas à mão desta área têm guarda derivada do `app/`**
    (`tests/lib/hand-written-lists.test.ts`, pós-merge do 5c): toda rota do
    BFF com `GET` atrás de sessão está na lista de 401 do smoke
    (`e2e/authorization.spec.ts`), e toda `page.tsx` sob `app/[locale]/admin`
    está no `ALL_ROUTES` do `capture-admin.mjs` — nas duas direções. E **o
    caminho que cada `proxyToApi` repassa — e, desde a Fase 7c, cada
    ``fetch(`${API_BASE_URL}/…`)`` das duas rotas anônimas — é conferido
    contra o roteador da API** por
    `apps/api/tests/security/bff-route-seam.test.ts`: um literal errado no
    BFF passava nos dois CIs e só falhava em produção
  - **a tabela de latência por rota tem a coluna "4xx" desde a Fase 7c**
    (`dashboard/golden-signals`): é onde o 429 das duas portas anônimas
    (`POST /api/events`, `POST /api/errors/client`) aparece — o contador
    existia na API desde a Fase 9 e nunca saía do processo. Até a promoção a
    API de produção não manda o campo (armadilha 37), e a célula desenha
    "—" sobre a ausência, nunca `NaN%`
  - **as telas de admin se fotografam com `pnpm --filter @newranews/web
    admin:capture`** (`scripts/capture-admin.mjs`). A baseline visual da §30
    exclui `/admin` porque exige sessão, então **esta área nunca esteve em
    captura nenhuma** — e é onde as fases 5, 6, 8, 9 e 11 do plano de
    observabilidade vão trabalhar. O script forja o cookie com a mesma mecânica
    do `e2e/support/session.ts`, **só aceita localhost**, e exige um
    `NEXTAUTH_SECRET` local **diferente do de produção**: com o mesmo valor dos
    dois lados, o token forjado aqui vale lá. Nada disso mora no app — apagar o
    arquivo deixa o produto bit a bit igual, e é isso que separa a ferramenta de
    um atalho de autenticação (OWASP M10 / CWE-489). Desde o 5c ele fotografa
    as três abas, e o seed popula `ErrorEvent`, `AuditEvent` e `DailyUptime`
    para a foto não sair com arco em zero e trilha vazia. **Desde a Fase 7b
    fotografa também o error boundary** (`admin-metrics-error`): a opção
    `breakBff` intercepta o BFF dos sinais de ouro com `routes: null`, o
    `GoldenSignals` lança no render e o `admin/metrics/error.tsx` renderiza
    — sem `throw` no produto. O relato do boundary **não** é interceptado:
    com a API de pé, cada captura dessa rota grava uma linha `WEB` de verdade
    no banco local, visível na `/admin/security` depois do flush. **E a foto
    espera a tela sem esqueleto** (nenhum `.animate-pulse`), não só o
    `networkidle`: contra um branch do Neon (Fase 12 do plano, ~1,7 s por
    consulta) a `/admin` saiu toda em esqueleto com HTTP 200. Se não assentar
    em 30 s, a foto **falha com o motivo**

## SEO (Fase 7)

**Nenhuma página escreve metadata à mão.** `lib/seo.ts` tem os dois helpers e
`tests/lib/seo.test.ts` falha se alguma `generateMetadata` não passar por um
deles.

| Peça | Papel |
|---|---|
| `lib/seo.ts` → `pageMetadata` | a metadata inteira de uma página pública |
| `lib/seo.ts` → `alternatesFor` | canonical + hreflang, para as `noindex` |
| `lib/json-ld.ts` | os nós de dado estruturado |
| `components/seo/json-ld.tsx` | serializa um nó (ou `@graph`) num `<script>` |
| `components/editorial/breadcrumb.tsx` | a trilha visível |
| `app/news-sitemap.xml/route.ts` | o sitemap do Google Notícias |

Regras que não são óbvias no código:

- **A metadata do Next não faz merge profundo.** O layout declara
  `openGraph: { type, siteName, locale }` e `twitter: { card }`; a página que
  declara os seus **substitui o objeto inteiro**. Medido no HTML de produção da
  Fase 6: nenhuma página tinha `og:type`, `og:site_name`, `og:locale` nem
  `og:image`, e cinco compartilhavam com `twitter:card: summary`. É `pageMetadata`
  quem repõe os defaults — não repita os quatro campos na página.
- **O caminho sem prefixo de idioma é escrito uma vez por página.** `pageMetadata`
  deriva dele o `canonical`, os três `hreflang` (incluindo `x-default`) e o
  `og:url`. Eram quinze cópias de `{ 'pt-BR': '/pt-BR/x', en: '/en/x' }`.
- **`canonical` é auto-referente.** Canonizar `/en` para `/pt-BR` tiraria do
  índice justamente a versão que serve quem busca em inglês. Auto-canonical +
  hreflang recíproco é o par certo para conjunto de idioma.
- **Rota de metadata gerada não tem extensão, e o middleware precisa saber.** O
  matcher exclui o que tem ponto (`sitemap.xml`, `icon.svg`); `opengraph-image` e
  `apple-icon` não têm, e eram redirecionados para `/pt-BR/...` → 404. A imagem
  de compartilhamento e o ícone do iOS ficaram inalcançáveis até a Fase 7. Rota
  de metadata nova entra no matcher.
- **A URL da imagem OG é `SITE_OG_IMAGE`, sem `.png`.** O `/opengraph-image.png`
  que a tela do briefing usava desde a Fase 5 nunca existiu.
- **Autoria no JSON-LD segue quem escreveu.** Em `/news/[id]` o `author` é o
  veículo e o `publisher` é o Newra News, com `isBasedOn` na matéria original;
  no briefing o `author` é o site e as fontes viram `citation`. Carimbar texto de
  terceiro como nosso é o mesmo erro que a §8 evita na interface.
- **A trilha visível e o `BreadcrumbList` recebem a mesma lista.** A página monta
  `BreadcrumbStep[]` uma vez e passa às duas pontas — o Google pede que o dado
  estruturado descreva a trilha visível, e duas listas paralelas divergem no
  primeiro degrau renomeado. Degrau sem `path` é a página atual: não vira link e
  leva `aria-current`.
- **A trilha é uma linha só.** Com `flex-wrap` o degrau atual pedia a largura
  inteira antes de truncar e caía para a segunda linha.
- **O news sitemap só leva as URLs `pt-BR`, e é decisão sobre o conteúdo.** As
  fontes RSS são brasileiras: o corpo é o mesmo texto em português nas duas URLs,
  e o que `/en` traduz é a moldura. `news:language` é ISO 639 (`pt`), não o
  BCP-47 da rota. Janela de 48h e teto de 1.000 URLs são do formato.
- **Dois sitemaps no `robots.txt`.** O geral descreve o acervo; o de notícias, a
  janela. O cron diário invalida os dois.
- **Os dois sitemaps relançam a falha da API onde o resultado é publicado, e
  nenhum tem `new Date()` na saída.** Pela regra da Vercel, 5xx na
  revalidação é falha e **mantém o documento anterior**; 200 vazio é sucesso
  e o substitui — foi assim que, com a API suspensa em 19/09/2026, o geral
  caiu de 386 para 10 URLs e o de notícias de 612 para zero. É
  `nullUnlessPublishing`, como na Home: no CI (sem API, sem publicação) o
  documento sai válido e vazio. E o `lastModified` das listagens é a data do
  item mais novo, `/about` e `/newsletter` não declaram data — um `lastmod`
  que muda toda hora regenerava o documento toda hora.
- **`formatArticleDate` lê em UTC; `formatDate`/`formatDateTime`, no fuso local.**
  `Article.date` é data de calendário gravada à meia-noite UTC — lida no fuso
  local, num fuso negativo ela vira a véspera. Era assim que `/article/2026-08-22`
  exibia "21 de agosto", e o servidor (UTC) e o navegador renderizavam diferente.
  Para um **instante** (`createdAt`, `generatedAt`) o fuso de quem lê é o certo.

## Analytics (Fase 8, PR 2)

A camada de eventos da parte 1 de `docs/v2/04-analytics-e-slots.md`. **Nenhum
componente importa provider** — só `track`.

| Peça | Papel |
|---|---|
| `lib/analytics/index.ts` | `track()`, a fila e o transporte |
| `lib/analytics/consent.ts` | a decisão, DNT e GPC |
| `lib/analytics/session.ts` | o `sessionId`, em `sessionStorage` |
| `lib/analytics/sanitize.ts` | a higiene do termo de busca |
| `components/analytics/page-view.tsx` | `homepage_view`/`category_view` de dentro de uma página server |
| `app/api/events/route.ts` | o repasse same-origin para a API |

Regras que não são óbvias no código:

- **O destino é `/api/events` do próprio Next, e não a API direto.** `sendBeacon`
  é o único transporte que o navegador promete entregar durante uma navegação —
  que é justamente quando o evento mais interessante acontece — e ele **não sabe
  fazer preflight**. Um POST `application/json` para outra origem exigiria
  preflight e o beacon falharia em silêncio. Same-origin, não há preflight.
- **O `sessionId` mora em `sessionStorage`, nunca em `localStorage`.** Em
  `localStorage` ele viraria identificador estável entre visitas, e é essa linha
  que separa medição anônima de dado pessoal.
- **Mede por padrão, e o único opt-out é o do navegador.** A camada é
  *cookieless*, sem identificador entre sessões e sem terceiro: o tratamento se
  apoia em legítimo interesse, não em consentimento. `isTrackingAllowed()`
  respeita **DNT e Global Privacy Control**, e mais nada — a máquina de decisão
  (`granted`/`denied`) existiu para o banner que foi removido com os anúncios, e
  sem quem escrevesse a decisão ela lia uma chave que ninguém gravava. Controle
  explícito de opt-out na interface é item em aberto.
- **Navegador sob automação não é medido** (`navigator.webdriver === true`,
  13.4 do plano de observabilidade, 09/10/2026). Não é oposição — é que não há
  leitor: medido, o Chromium do Playwright (Smoke, baseline, `admin:capture`)
  expõe o sinal, e as ferramentas enchiam a profundidade de leitura (1.034
  leituras a 90% contra zero aberturas em 01/10). O sinal é a regra do
  WebDriver, não o user agent — o Lighthouse se apresenta como um celular
  emulado. **O Lighthouse CI só o expõe porque o `.lighthouserc.json` passa
  `--enable-automation`**: o `HeadlessChrome/154` do runner não o declara
  sozinho, e em 10/10/2026 cada carga da Home pelo Lighthouse virou um
  `homepage_view` em produção (a medição do 13c tinha sido local). Guarda em
  `tests/lib/analytics.test.ts`; ferramenta nova que abra o site em produção
  declara a automação, ou entra na métrica.
- **`source` e `position` são props obrigatórias nos cards.** Opcionais, um uso
  novo nasceria sem atribuição e a falta só apareceria na hora de ler a métrica.
  O compilador é quem cobra.
- **Os cards de briefing não têm `position`**, e não é esquecimento: o payload
  de `briefing_open` não tem esse campo. Prop que não chega a lugar nenhum é a
  armadilha do controle sem consequência, em forma de prop.
- **`favorite_add` só sai ao salvar, e só para `NEWS`.** Não há evento de
  remoção no catálogo, e medir o desfazer com o mesmo evento inflaria "saves por
  usuário". Briefing não tem categoria, e o payload exige uma — salvar briefing
  fica sem medição até o catálogo ganhar evento próprio.
- **`share` mede os dois canais que existem** (`native-share`, `copy-link`), e
  só **depois** do `await`: cancelar a folha de compartilhamento rejeita a
  promessa, e medir antes contaria intenção como compartilhamento. Os outros
  três canais do vocabulário não têm botão — vocabulário maior que a interface
  é contrato de dado, não controle prometido.
- **`newsletter_signup` leva `origin`** porque o mesmo formulário aparece no
  rodapé e no CTA editorial, e somar os dois num número só esconde qual
  converte.
- **`search` dispara quando a consulta resolve, não a cada tecla**, e o termo
  passa por `sanitizeSearchQuery`. Descartado, o evento inteiro não sai: um
  `search` sem termo diria "alguém buscou algo e achou zero", que não responde a
  pergunta que o evento existe para responder.
- **`PageView` é um componente que renderiza `null`.** Evento só sai de client
  component, e transformar a Home inteira em client component por causa de uma
  chamada é o que a §17 proíbe. O `useRef` guarda a montagem dupla do
  StrictMode — sem ele, a contagem de sessões sairia dobrada de todo ambiente
  de desenvolvimento.
- **Profundidade de leitura mede o corpo do texto, não a página.** A tela
  termina em relacionadas e num CTA; incluí-los faria "90% da página" ser
  alcançável sem ler o último terço da matéria. Daí o `id` no `ArticleBody`.
- **E só conta depois da primeira rolagem** (13.4). A medição da montagem
  fazia texto curto "nascer 100% lido", e a captura de página inteira estica a
  viewport até o texto inteiro "passar" por ela — o `resize` mede, mas não
  acorda a medição. Depois da primeira rolagem tudo conta.
- **O `ScrollDepth` registra também o denominador**: `article_view`, uma vez
  por montagem (com o `useRef` do StrictMode), com a mesma chave dos
  limiares. A "leitura completa" é `completed / viewed`, cruzada pela API
  sobre o par (sessão, conteúdo) — não mais `scroll90 / opened`, que dividia
  pelo clique no card, que quem chega pelo buscador não dá. A tela lê por
  `readThroughOf` (`lib/reading-depth.ts`): campo ausente (a API de produção
  antes da promoção, armadilha 37) é "indisponível"; nenhuma tela vista é
  "—", nunca 0 %.
- **O guard do `requestAnimationFrame` é um booleano, não o id do frame.**
  Zerar o id dentro do callback só funciona porque o rAF do navegador é
  assíncrono: a atribuição acontece **depois** dele, e uma implementação
  síncrona reescreveria o `null` e travaria o agendamento para sempre.
- **`track()` nunca lança e nunca bloqueia**, e a fila é esvaziada **antes** do
  envio: falha de transporte perde o lote em vez de acumular memória presa.

## Segurança do navegador e estado de falha (Fase 10)

| Peça | Papel |
|---|---|
| `lib/security-headers.js` | os seis cabeçalhos de defesa e a CSP — **a mesma fonte que o `next.config.js` lê** |
| `lib/api.ts` → `ApiError` | a falha **com o status**: `null` é transporte, 404/400 é sobre o pedido |
| `lib/api.ts` → `nullIfNotFound` | o que separa "não encontrada" de "deu erro" |
| `lib/use-results-focus.ts` | foco + rolagem ao virar página, respeitando `prefers-reduced-motion` |
| `app/api/errors/client/route.ts` | o repasse **anônimo** do relato de um error boundary para `POST /api/errors/client` (Fase 7c do plano de observabilidade) — modelo do `app/api/events/route.ts`: sem `proxyToApi`, só corpo e content type atravessam, o status da API (inclusive o 429) atravessa intacto, o `catch` escreve `bff.errors.client`. Quem o chama é o reporter dos boundaries (Fase 7b) |
| `lib/report-client-error.ts` | o reporter (Fase 7b): `reportClientError` monta o `ClientErrorReport` (`message` no teto, `digest` só quando há, `path` sem query) e o manda com `keepalive`, **nunca lança** — dentro de um boundary, uma segunda exceção é a falha dupla; `useReportClientError` chama uma vez por montagem (`useRef` contra o StrictMode, como o `PageView`). Segunda exceção declarada do `bff-seam` (sem `signal`: um prazo abortaria a única tentativa) |
| `components/errors/error-state.tsx` | a casca única dos **cinco** boundaries — os quatro `error.tsx` e o `global-error.tsx`: `h1`, descrição, botão, o `digest` em texto pequeno selecionável (o papel do `requestId` no 500 da API), e é ela que reporta. **Tudo por prop e sem next-intl**, porque o boundary raiz renderiza fora do provider; cada `error.tsx` chama o próprio `t('…')` para a chave ficar literal no arquivo. `layout='inset'` no `admin/metrics/error.tsx`, que já está dentro do contêiner do `admin/layout.tsx` (armadilha 11) |
| `app/global-error.tsx` | o boundary raiz — o único crash que o `[locale]/error.tsx` não alcança (o do layout de idioma). Detalhe na "Restrição importante" do topo |
| `tests/security/` | três suítes: cabeçalhos, superfície do navegador, otimizador de imagem |
| `tests/lib/state-matrix.test.ts` | a matriz de todas as rotas × 4 estados, como asserção — a contagem mora no `toHaveLength` dela |

Regras que não são óbvias no código:

- **O `globals.css` mora em `app/layout.tsx`, e só lá.** O Next prende o chunk
  do CSS à entrada que o importa; a rota `_not-found` da raiz não passa pelo
  layout de idioma e ia ao ar **sem folha de estilo nenhuma**. Importar nos dois
  lugares não resolve — o Next deduplica e o chunk fica onde estava.
- **`.catch(() => valor)` numa página é proibido, e há guarda.** Ele confunde "a
  API disse não" com "a API não respondeu", e a ISR fixa a confusão por uma
  hora. Em `catch` que alimente `notFound()`, use `nullIfNotFound`. Onde o valor
  vira `initialData`, continua sendo `prefetch` — que falha em `undefined` no
  CI e no local, e **relança na Vercel** desde 01/10/2026: com `undefined`, a
  revalidação da `/news` com a API dormindo gravou a listagem **sem nenhuma
  matéria** por uma hora (Fase 12 do plano de observabilidade, A7.16).
  **A guarda alcança tudo sob `app/` com `export const revalidate`** — não só
  `app/[locale]`: os dois sitemaps ficaram fora dela por diretório até
  19/09/2026, e regeneraram vazios com a API suspensa.
- **A Home usa `nullUnlessPublishing`, e "build" não é uma coisa só.** Onde o
  resultado é **publicado** — build da Vercel e revalidação da ISR — a exceção
  sobe: o deploy anterior fica no ar, ou a última página boa fica. Onde nada é
  publicado (o build do CI, que roda sem API de propósito, e o local) ela
  devolve `null` e a tela desenha o estado vazio. A primeira versão simplesmente
  não capturava, e o job Build reprovou com `ECONNREFUSED` — foi o CI que
  ensinou a distinção.
- **A borda do Render devolve 429 a tráfego da Vercel, de vez em quando, e o
  servidor resiste em vez de contornar.** Medido em 01/10/2026: 429 em 0,1 s,
  de fora da API (ela loga todo status e não há 429), até com a instância
  acordada, e só contra a Vercel. O `fetchApi` repete 429/503 **só no
  servidor** (`API_RETRY_*` em `lib/timeouts.ts`; no navegador quem repete é
  o TanStack Query — guarda em `tests/lib/api-retry.test.ts`, em ambiente
  `node`); o cron espera e repete aquecimento, disparo e sonda do run
  (`PIPELINE_REFUSED_PAUSE_MS`, `PIPELINE_TRIGGER_ATTEMPTS`). Um build que
  cai com 429 no prerender deixa o deploy anterior no ar — "Redeploy" mais
  tarde. O `scripts/warm-api.mjs`, no `build`, é diagnóstico: diz se o 429 veio
  da API (`x-ratelimit-*`) ou da borda.
- **O `fetchApi` tem dois prazos, e o do servidor cobre a acordada do Render**
  (05/10/2026). A acordada mede ~52 s; com 8 s, a primeira página não
  guardada pedida com a API dormindo virava a 500 estática do Next (log de
  05/10, `/en/news/[id]` → `TimeoutError`). `fetchApiDeadlineMs()` devolve
  `API_RENDER_TIMEOUT_MS` (60 s) fora do navegador e `API_TIMEOUT_MS` (8 s)
  dentro — o BFF, o sign-in e o cron têm os seus. O teto é o da função: 300 s
  com Fluid compute no Hobby ("10 s" era o modelo antigo). Guardas em
  `tests/lib/api-retry.test.ts` (servidor) e
  `tests/lib/api-deadline-browser.test.ts` (navegador). **Não suba o
  `API_TIMEOUT_MS` para resolver isso**: ele tem de ficar abaixo do
  `BFF_TIMEOUT_MS`, e quem filtra o acervo não espera um minuto.
- **A 404 raiz não tem `NextIntlClientProvider`, e nenhum outro arquivo de
  `app/` além do layout de idioma pode ter** (05/10/2026). O Next serializa a
  árvore do `app/not-found.tsx` no payload de **toda** rota; o provider dela
  levava o dicionário pt-BR inteiro para cada página (30 KB de 110 KB do RSC
  numa `/news/[id]`), e a Vercel cobra ISR Write por 8 KB. Guarda em
  `tests/lib/isr-determinism.test.ts`. **A exceção, desde 16/10/2026 (item
  102), é o `FullMessagesProvider`** (`components/i18n/`): o layout de idioma
  passou a mandar só o recorte público, e `/admin`, `/account` e `/favorites`
  — `force-dynamic`, fora da ISR — embrulham a própria tela nele para receber
  o dicionário inteiro. Ele só pode aparecer em arquivo `force-dynamic`;
  guarda em `tests/lib/client-messages.test.ts`.
- **Id fora do formato UUID devolve 400, não 404**, e os dois significam "não
  existe" para quem lê. `isAboutTheRequest` cobre os dois; tratar só o 404
  mandaria URL digitada errada para a página de erro.
- **Nada de `window.scrollTo` solto.** `behavior: 'smooth'` explícito vence o
  reset de `prefers-reduced-motion` do CSS. Rolagem programática passa por
  `useResultsFocus`, que também leva o foco — rolar sem mover o foco deixa
  viewport e cursor em lugares diferentes, e não anuncia nada.
- **Alvo de foco por programa precisa de `tabIndex={-1}` e de nome acessível.**
  A região de resultados é nomeada por `aria-labelledby` apontando para a
  contagem, e **a contagem nunca desmonta** — `aria-labelledby` para um id
  ausente deixa a região sem nome, e o foco pousa num contêiner mudo.
- **Erro de formulário precisa de `role='alert'` *e* `aria-describedby`.** O
  primeiro anuncia uma vez; o segundo é o que faz a mensagem ser lida de novo ao
  voltar ao campo. O id é por instância (`useId`): o formulário da newsletter
  aparece duas vezes na mesma página.
- **A CSP carrega `'unsafe-inline'` no `script-src`, e está escrito por quê.** A
  Home tem 63 scripts inline, 61 deles chunks de Flight que mudam por rota e por
  regeneração. Nonce exigiria cabeçalho por requisição e tornaria todas as
  páginas dinâmicas.
- **`connect-src` precisa da origem da API.** O navegador fala com ela direto
  (`lib/api.ts`); só o que passa pelo BFF é same-origin. Sem isso, a tela trava
  no esqueleto — em produção e só lá.
- **O otimizador de imagem aceita qualquer host, com aceite de risco escrito.**
  Lista de hosts derivada das fontes **não funciona**: a NewsData.io agrega
  centenas de veículos (87 fontes, 95 hosts no acervo). O que limita o abuso é o
  teto de `deviceSizes`, um formato só e `minimumCacheTTL` — mexer neles reprova
  a suíte.
- **Todo `sizes` termina em largura fixa acima do breakpoint do contêiner.**
  `66vw` num monitor de 2560 px pede 1.690 px para desenhar 790. O hero usa
  `62vw`, medido nas duas pontas da faixa fluida.
- **Só os dois heros têm `sizes`; o resto tem uma largura só** (item 102,
  16/10/2026). Com `fill` + `sizes`, o `next/image` põe a **maior** largura do
  `srcset` no `src` — as 30 imagens da Home saíam com `w=1920`, e o robô que
  lê o `src` transformava a miniatura de 96 px a 1920. O `StoryImage` recebe
  `sizes` (o `srcset` inteiro, para o LCP) **ou** `fixedWidth` (um `src` com a
  URL do otimizador, `unoptimized`, sem `srcset`); as larguras são as de
  `FIXED_IMAGE_WIDTH` (`lib/image-widths.ts`: 192 · 828 · 1200) e têm de estar
  em `deviceSizes`/`imageSizes` — fora da lista o otimizador responde 400.
  Imagem nova fora do LCP usa `fixedWidth`; a guarda reprova `sizes` fora dos
  heros. E o `robots.txt` tira `/_next/image` do rastreio: o `og:image` e o
  JSON-LD apontam direto para a fonte.
- **O ClaudeBot, o GPTBot e o Applebot têm um grupo próprio no
  `robots.txt`, e ficam fora das matérias** (`/pt-BR/news/`, `/en/news/` —
  decisões do dono: o ClaudeBot em 16/10/2026, que fazia 578 das 597
  regenerações da ISR do dia; os outros dois em 11/11/2026, que mantinham a
  API do Render acordada 22–24 h/dia, com 638 regenerações do Applebot em
  12 h). Cada regeneração de `/news/[id]` chama a API, então **robô que lê
  as matérias custa hora do Render, não só ISR Write**. **Robô com grupo
  próprio ignora o `*`** (RFC 9309, §2.2.1), então toda regra que valha para
  todos — hoje o `/_next/image` — tem de ser repetida nele. A barra final de
  `/news/` mantém a listagem aberta. `tests/lib/robots.test.ts` escolhe o
  grupo como o robô escolhe, lê o texto que o Next serializa e cobra que o
  grupo `*` não mude. Robô novo no log de CDN regenerando as matérias é o
  mesmo tratamento, com o dono decidindo.
- **A baseline cobre as 12 rotas nos dois temas.** Escuro é onde token errado
  aparece; `bg-white` é invisível no claro e ilegível no escuro, e a suíte
  proíbe cor fixa fora dos quatro véus declarados.

## Estilo — design tokens da V2 (Fase 1)

Os tokens vivem em `styles/tokens.css`, importado pelo `globals.css` **antes de
qualquer regra**. Valores fechados em `docs/v2/01-design-tokens.md`; não decidir
cor, fonte ou espaçamento fora de lá.

### Duas camadas — e por que só uma existe como classe

- **Camada 1 (paleta)** — `--brand-600`, `--ink-950`, `--night-800`… Fixa, não
  muda com o tema e **não entra no `@theme`**. Ou seja: `bg-brand-600` não é uma
  classe válida. Não gera erro de build, só não pinta nada.
- **Camada 2 (semântica)** — é o que os componentes escrevem. Só ela é
  redeclarada no `.dark`.

| Papel | Classe |
|---|---|
| fundo da página / superfície / superfície elevada | `bg-bg`, `bg-surface`, `bg-surface-raised` |
| destaque editorial (callout, item ativo de nav) | `bg-surface-accent` |
| superfície de marca — escura **nos dois temas** (rodapé) | `bg-surface-brand` + `text-on-brand` |
| texto: principal / secundário / metadata | `text-ink`, `text-ink-secondary`, `text-ink-muted` |
| link e hover | `text-link`, `hover:text-link-hover` |
| laranja de preenchimento, ícone, borda | `text-brand-accent`, `bg-brand-accent` |
| laranja em **texto** (inclusive kicker) | `text-link` — ver aviso abaixo |
| botão sólido laranja (não inverte) | `bg-brand-solid` + `text-on-brand` |
| divisória decorativa / borda de controle | `border-line` / `border-line-strong` |
| estado | `text-danger`, `text-success` (e `-on-brand` sobre `bg-surface-brand`) |
| marca genuína (logo, placeholder) — fixa | `text-brand-mark`, `from-brand-mark` |

Os nomes do shadcn (`bg-card`, `text-muted-foreground`, `bg-primary`…) continuam
válidos e apontam para a mesma camada 2 — use-os dentro de `components/ui/`.

> ⚠️ **`--brand-accent` não vai em texto.** É `brand-600`: sobre
> `surface-accent` dá 4,21:1, o que passa os 3:1 de ícone e **reprova** os
> 4,5:1 de texto. Havendo texto na linha, o token é `--link` (`brand-700`,
> 5,77:1). A armadilha é a linha que mistura ícone e texto e herda a cor pelos
> dois — foi assim que o kicker do `article-card` passou por build, lint,
> testes e pelo `check-contrast.mjs`, e só caiu no Lighthouse de produção.

### Regras que a suíte cobre

`tests/lib/design-tokens.test.ts` falha se alguma delas for quebrada:

- **nada de camada 1 em componente** — `bg-brand-600`, `text-ink-950`, etc.;
- **nada de opacidade sobre `--text-muted`** — já é o nível mais claro que passa
  AA sólido; `/70` cai para 2,70:1. Opacidade sobre `--text-primary` vai até
  `/60`. Para enfraquecer um **ornamento** (o "404"), use `text-line-strong`;
- **nada de cor crua do Tailwind** (`text-green-600`, `text-red-300`…);
- **nada de sombra em conteúdo editorial** — só `shadow-overlay` (dropdown, menu
  mobile) e `shadow-modal`. Separação vem de borda, superfície e espaço;
- **nada de `rounded-xl`/`2xl`/`3xl`/`4xl`** — a escala tem 5 níveis e esses
  quatro ficaram fora dela;
- **nada de `duration-<número>`** — use `duration-fast|base|slow`.

Ao introduzir combinação de cor nova, rode `pnpm --filter @newranews/web
contrast:check` — ele lê o `tokens.css` e mede, inclusive as composições de
opacidade.

> ⚠️ **Um token do `@theme` pode sombrear uma utility do core, e nada avisa.**
> No Tailwind v4 um `--spacing-<nome>` gera o eixo de espaço inteiro, e
> `inline-<valor>` ali é `inline-size`. Como o projeto declara
> `--spacing-block`, a folha ganha **dois** `.inline-block` — o de display e o
> do token — na mesma especificidade, e vence o último. Resultado medido na
> `/pt-BR/account`: os quatro links da faixa com **33 px** cada
> (`clamp(1.5rem, 1.25rem + 1vw, 2.5rem)` a 1280 px = 32,80 px), o texto vazando
> da caixa, e as abas escritas umas sobre as outras. **Use `inline-flex`.**
>
> A guarda em `tests/lib/design-tokens.test.ts` **deriva a lista dos tokens**,
> então declarar `--spacing-flex` amanhã põe `inline-flex` nela sozinho — e esse
> é o caso que dói, porque `inline-flex` está em uso por todo o projeto.

> ⚠️ **`cn` precisa conhecer a escala tipográfica — e conhece.** O
> `tailwind-merge` resolve `text-<valor>` por heurística: sabe que `text-sm` é
> tamanho e `text-red-500` é cor, e joga **todo o resto num grupo só**. Como a
> V2 nomeia a escala por papel, `cn('text-meta', 'text-ink-muted')` devolvia só
> `text-meta` — a cor sumia do HTML sem erro de build, lint ou tipo, e o
> elemento herdava a cor do pai. Foi assim que a metadata dos cards renderizou
> em `--ink` cheio da Fase 1 até a Fase 3 (passava no contraste, então o
> Lighthouse nunca reclamou; o que se perdia era hierarquia). `lib/utils.ts`
> declara a escala como `font-size` e `tests/lib/cn.test.ts` é a guarda —
> **ao acrescentar um nome novo à escala em `tokens.css`, acrescente também
> em `TYPOGRAPHY_SCALE`.**
>
> Efeito colateral correto disso: `leading-*` junto de um tamanho nomeado
> dentro de `cn` é descartado, porque a escala já carrega a própria entrelinha.

### Tipografia, forma e ritmo

- `font-display` = **Newsreader** (serif, manchetes) · `font-sans` = **Inter**
  (interface). Ambas por `next/font/google` no `app/[locale]/layout.tsx`.
- Escala por papel, não por tamanho: `text-display`, `text-h1`…`text-h4`,
  `text-body-lg`, `text-body`, `text-body-sm`, `text-meta`, `text-overline`.
- Radius, 5 níveis e só: `rounded-none`, `rounded-sm` (4px), `rounded-md` (8px,
  botão e input), `rounded-lg` (12px, card), `rounded-full` (badge, avatar).
  0 e 12px são os extremos — `rounded-xl` e acima estão fora da escala.
- Ritmo: `py-section`, `gap-block`, `px-gutter`; larguras `max-w-prose` (68ch),
  `max-w-narrow`, `max-w-wide`; `container-editorial` faz os três de uma vez.
- Motion: `duration-fast|base|slow` + `ease-standard`/`ease-exit`. O
  `prefers-reduced-motion` é regra global no `globals.css`.
- Camadas: `z-base|dropdown|header|overlay|modal|toast`. Um `z-10` local dentro
  de um componente (o botão de favoritar sobre o card) não é camada de página e
  fica de fora da tabela.

> A escala tipográfica e os tokens de ritmo existem mas quase não são usados
> ainda — trocar contêiner e hierarquia é trabalho da Fase 2/3. O Tailwind v4 só
> emite a utility quando alguém a escreve, então elas não aparecem no CSS gerado
> até serem adotadas.

### Componentes editoriais

`components/editorial/` é a camada acima dos primitivos do shadcn (§11 do
plano).

| Peça | Papel |
|---|---|
| `article-meta` · `source-badge` · `reading-time` | a linha de metadata (Fase 1) |
| `story-card` · `story-card-horizontal` · `story-card-compact` | vertical com imagem · miniatura + manchete · só manchete |
| `story-image` | caixa de imagem + placeholder de marca |
| `section-heading` | filete + título + "ver tudo" |
| `hero-story` · `briefing-card` · `top-stories` · `trending-list` · `latest-stories` · `category-section` | os blocos da Home (Fase 3) |
| `highlight-term` | envolve em `<mark>` o termo buscado (Fase 4) |
| `pagination` | paginação numerada — do acervo **e** do histórico (Fase 4/5) |
| `article-hero` · `article-body` · `article-skeleton` | a abertura, o corpo e a espera das telas de leitura (Fase 5) |
| `ai-disclosure` · `source-list` · `share-button` · `related-stories` | as peças da §8 e §9 (Fase 5) |
| `save-button` · `briefing-card-compact` | salvar qualquer item · o briefing na forma do card compacto (Fase 6) |
| `breadcrumb` | a trilha das telas de leitura, espelhada no `BreadcrumbList` (Fase 7) |

Regras que não são óbvias no código:

- **Os cards são client components de propósito.** Precisam de
  `useTranslations` para o rótulo da categoria, e um server component
  assíncrono **não pode** ser renderizado de dentro de um client component —
  o que quebraria o reuso na listagem CSR de `/news`. Continuam renderizando
  no servidor: a Home é SSG/ISR.
- **Não passe `sourceHref` dentro de um card que já é um link** — âncora
  aninhada.
- **Bloco sem dado devolve `null`, e o wrapper do grid também sai.** Um grid
  vazio tem altura zero mas ainda consome o `gap-section` do pai, e o buraco no
  meio da página não tem explicação para quem olha. `hero` nulo, `briefing`
  nulo, `trending` vazio e categoria sem matéria são estados **normais** — o
  endpoint está certo, a tela é que precisa desenhar sem eles.
- **Notícia sem foto é card de texto, não card com placeholder.** Medido em
  25/08/2026: **1.703 das 6.669 (25,5%) não têm imagem em lugar nenhum do
  feed**. `StoryCard`, `HeroStory` e `StoryCardHorizontal` **não renderizam a
  caixa** quando `imageUrl` é nulo — a manchete sobe um degrau da escala, o dek
  ganha linhas, e um filete da categoria segura a coluna. A célula mantém a
  altura das vizinhas (medido: 387 px a 1280), que era a única coisa que o
  retângulo laranja resolvia. O `StoryImage` continua existindo para o caso em
  que sempre foi certo: a foto que **existe e não carrega**.
- **`heading-level` é prop, não valor fixo.** O mesmo card é `h3` na Home
  (abaixo do `h2` da seção) e pode ser `h2` numa listagem. Heading fixo foi o
  que deixou `heading-order` reprovando em `/news` e `/article`.
- **O numeral do ranking é `aria-hidden`** — a posição já é semântica pelo
  `<ol>`, e ouvir "3" antes da manchete é a mesma informação duas vezes.
- **A Home tem `h1` `sr-only`.** Não há título visível próprio (quem abre vê a
  manchete do dia), mas página sem `h1` reprova `heading-order`.
- **`action` é slot, e fica fora da âncora.** `hero-story` e
  `story-card-horizontal` aceitam um `ReactNode` no canto — hoje só o favoritar
  da `/news`. Dentro do `<Link>` seria botão aninhado em link, e um clique
  dispararia os dois.
- **`highlight` é opcional e vazio não faz nada.** `HighlightTerm` casa pelo
  literal, com escape de regex: `C++` como padrão é quantificador inválido, e
  casar de forma mais esperta destacaria trecho que não foi o motivo do
  resultado.

### Monetização — **o site não exibe anúncio**

Decisão de 22/08/2026. `AdSlot`, `lib/ads.ts`, o banner de consentimento e o hook
de viewability **foram removidos** — ~750 linhas que nunca iriam ao ar. O que
resta em `editorial/newsletter-cta.tsx` é CTA da própria newsletter, que é
conteúdo, não inventário (por isso saiu de `monetization/`, pasta que deixou de
existir).

**Ao considerar reintroduzir espaço pago**, leia primeiro a §21 do plano e o item
29 do `docs/progress.md`: patrocínio de newsletter e Newra Plus estão adiados com
gatilho num número, não numa data, e publicidade está **cancelada por decisão**.

### Outras regras de estilo
- Mobile-first com Tailwind
- Sem CSS modules ou styled-components
- `components/ui/` é shadcn: alterar só o que os tokens exigem (radius,
  superfície), nunca a API dos componentes

## Ecossistema de conta (Fase 6)

Quatro telas atrás de sessão — `/account`, `/account/preferences`,
`/account/newsletter` e `/favorites` — sobre `GET /api/account` e
`/api/favorites`.

| Peça | Papel |
|---|---|
| `account/account-nav` | as quatro abas; `/favorites` entra como a quarta |
| `admin/admin-nav` | as três abas do painel: Painel, Métricas e Logs e segurança (§4.1 do plano de observabilidade) |
| `admin/day-strip` · `admin/sortable-header` | a casca da faixa de 30 dias e o cabeçalho ordenável — as duas peças que a Fase 11 extraiu para a segunda faixa e a segunda tabela do admin |
| `account/profile-card` | identidade, quanto foi salvo, e a saída |
| `account/preferences-form` | assuntos e tema |
| `account/newsletter-settings` | inscrição no briefing diário |
| `favorites/favorites-list` | a lista única de salvos |

Regras que não são óbvias no código:

- **O perfil é de leitura, e é decisão.** `upsertUser` reescreve `name` e
  `image` a cada sign-in: um campo editável ali seria desfeito no login
  seguinte, sem aviso. Nome próprio pede coluna própria.
- **Só entra controle que muda alguma coisa.** "Horário do briefing" (§19) não
  existe porque o pipeline roda num cron único — a mesma armadilha da pílula de
  contagem da Fase 4, agora em forma de seletor. E "receber por e-mail" é a
  inscrição da newsletter, não uma preferência: duas fontes de verdade para a
  mesma resposta discordariam no dia seguinte.
- **O tema é aplicado quando o servidor confirma**, a partir do que ele
  devolveu — aplicar no clique deixaria a tela escura com a escolha não gravada
  se o `PUT` falhasse. Quem escreve a chave `theme` do `localStorage` é
  `lib/theme.ts`, e só ele: são dois controles (o botão do cabeçalho e as
  preferências) mexendo no mesmo lugar. `SYSTEM` **apaga** a chave em vez de
  gravar o valor atual — gravado, o tema deixaria de acompanhar o aparelho.
- **A lista de salvos é uma só.** Notícia e briefing na ordem em que foram
  salvos, cada um com o seu card (`story-card-compact` e
  `briefing-card-compact`) e o mesmo `save-button` no estado preenchido — o
  gesto de remover é o mesmo de salvar.
- **`useIsFavorite` lê só ids** (`GET /api/favorites/ids`), uma consulta por
  sessão para todos os botões da página. Antes, a tela baixava 100 salvos com
  conteúdo e procurava no cliente: do 101º em diante o ícone mentia.
- **Tela de conta não pode ser SSG**, como `/favorites` e `/admin` já pagavam:
  o `redirect()` de sessão seria assado no HTML estático. O `force-dynamic`
  fica no layout do segmento.
- **`/favorites` continua em `/favorites`.** É a URL da V1, está no menu e na
  baseline visual; movê-la para dentro de `/account` pediria um redirect
  permanente para não ganhar nada.
