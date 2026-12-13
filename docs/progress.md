# Progresso do Projeto — Newra News

> Este arquivo é a fonte de verdade do progresso de desenvolvimento.
> Atualizar ao concluir cada milestone. Referenciar o commit correspondente.

---

## Fase Atual

> **Onde estamos, em uma linha (10/10/2026):** V2.0 com as **Fases 0 a 12
> concluídas** e a **13 (release final)** por abrir; o **plano de
> observabilidade** (itens **47–99**) com as Fases 1–12 fechadas e a 13 no ar
> inteira menos o 13.3 (~17/10) — o que sobra, com data ou gatilho, está em
> "O que sobra", no fim da §23 do plano. O detalhe de cada fase está nos
> itens numerados abaixo.
>
> *(A linha de 24/08/2026 dizia: "Fases 0 a 11 concluídas; a 12 é a última e
> pode abrir" — a numeração das fases finais mudou em 25/08.)*
>
> **O que segue nesta seção é um log de anexação, não uma ordem.** As entradas
> foram acrescentadas conforme cada fase fechou e não estão em ordem
> cronológica — a de baixo não é a mais recente. Para o estado atual, leia a
> linha acima ou o bloco "Status Atual" do `CLAUDE.md`; para o detalhe, o item
> numerado.

**Fase 5 — Polish e Portfólio** ✅ Concluída em 2026-08-15

> Fases 1–4 concluídas. Pipeline validado em produção: 89 artigos em 90 dias (17/mai → 14/ago), 1 gap, 0 falhas no último mês.
> NewsAPI substituída pela NewsData.io — provider ativo em produção desde 2026-08-16: 3 chaves ok (NewsData/Gemini/Groq), 8 categorias preenchidas, 491 notícias/dia.
> Checklist completo da Fase 5 fechado: UI/UX (item 7), code review geral, loading states + error boundaries e apresentação de portfólio (`docs/presentation.md`); typecheck adicionado ao CI.

**Newra News V2.0 — Fase 9 (Backend review)** ✅ Concluída em 2026-08-23 — **os seis eixos da §28 fechados**

> `review/v2-backend`. O balde de rate limit era **um só para a internet inteira** (medido em produção), o feed RSS escrevia no mesmo canal das instruções da IA, e o 500 devolvia a mensagem interna de qualquer erro. Sete achados de segurança, cada um com a guarda que o mantém fechado. Advisories de produção da API 21 → 6; 575 testes em 45 suítes → **728 em 54**. Ver **item 34**.

**Newra News V2.0 — Fase 0 (Discovery técnico)** ✅ Concluída em 2026-08-20

> Entregáveis em `docs/v2/` (5 documentos + baseline visual). Checklist da §28 do plano fechado. Ver **item 11**.

**Newra News V2.0 — Fase 0.5 (Backend editorial)** 🔶 Parcial em 2026-08-20

> Migration de auditoria do briefing entregue; os três endpoints editoriais ficam para a branch `feat/v2-editorial-api`, que precisa ser mergeada **antes** de a Fase 3 abrir. Ver **item 12**.

**Newra News V2.0 — Fase 1 (Foundation)** ✅ Concluída em 2026-08-20

> `apps/web/styles/tokens.css` implementa a paleta, a tipografia e o ritmo fechados na Fase 0; 480 testes verdes. Branch `feat/v2-design-foundation`. Ver **item 13**.

**Métricas restritas a ADMIN** ✅ 2026-08-20

> `/[locale]/dashboard` (pública, indexada, ISR) virou `/[locale]/admin/metrics`, e `GET /api/metrics/dashboard` passou a exigir JWT com role ADMIN. Ver **item 14**.

**Newra News V2.0 — Fase 2 (Shell)** ✅ Concluída em 2026-08-20 — **checklist da §28 fechado**

> Masthead em três linhas (§10), faixa de categorias, menu mobile, rodapé no ritmo dos tokens, `newsletter-cta`, a landing `/[locale]/newsletter` e as duas telas de texto (`/about`, `/newsletter/unsubscribe`). Lockup reavaliado e baseline recapturada. 522 testes verdes; acessibilidade 100 em todas as telas medidas. Ver **item 15**.

**Newra News V2.0 — Fase 0.5 (Backend editorial)** ✅ Concluída em 2026-08-20

> Os três endpoints entregues: `GET /api/home`, `/api/trending` (etapa 1) e `/api/news/:id/related`. 422 testes na API. Branch `feat/v2-editorial-api`. Ver **item 16**.

**Newra News V2.0 — Fase 3 (Home)** ✅ Concluída em 2026-08-21 — **checklist da §28 fechado**

> A Home editorial da §6: `HeroStory`, `DailyBrief`, `TopStories`, `TrendingList`, `CategorySections`, `AdSlot` e os layouts responsivos, mais a camada de cards da §11 que os alimenta. **Uma chamada de rede** (`GET /api/home`) no lugar de duas que montavam bem menos página. 625 testes verdes. Ver **item 17**.

**Newra News V2.0 — Fase 4 (News / Category)** ✅ Concluída em 2026-08-21 — **checklist da §28 fechado, verificada contra produção**

> A `/news` virou o acervo da §7: `category-nav` com contagem, busca com histórico local e destaque do termo, filtros de fonte/período/ordem, hero, lista editorial e paginação numerada. O **estado saiu do componente e foi para a URL** — até a Fase 3 ela só era lida. A contagem por categoria pediu um endpoint aditivo, `GET /api/news/facets`. Lighthouse **97·100·100·100** na rota (era 93), baseline recapturada, 786 testes verdes. Ver **item 19**.

**Pré-requisitos da Fase 5** ✅ Concluídos em 2026-08-21

> O artigo era buscado com a auditoria e as fontes e **servido sem elas** — o schema de resposta era o da V1 e o `fastify-type-provider-zod` serializa pelo schema. Corrigido; três itens do checklist da Fase 5 dependiam disso. Ver **item 20**.

**Newra News V2.0 — Fase 5 (Article)** ✅ Concluída em 2026-08-21 — **checklist da §28 fechado**

> As três telas de leitura: `/news/[id]`, `/article/[date]` e o histórico `/article`. Camada editorial nova (`article-hero`, `article-body`, `ai-disclosure`, `source-list`, `share-button`, `related-stories`) e a `pagination` promovida de `news/` para `editorial/`. A transparência de IA fica **só** no briefing; a notícia coletada declara a outra coisa. 820 testes verdes. Ver **item 21**.

**Newra News V2.0 — Fase 6 (Account ecosystem)** ✅ Concluída em 2026-08-22 — **checklist da §28 fechado, verificada contra produção**

> O ecossistema de conta em três PRs: banco e API (#116), telas (#117) e "somente salvos" no acervo (#118). `Favorite` virou polimórfico (`itemType` + `itemId`) e passou a alcançar o briefing; nasceram `/account`, `/account/preferences` e `/account/newsletter`; `/favorites` migrou para a camada editorial e o `news-card` da V1 saiu do repositório. **Acessibilidade 100 nas cinco rotas**, gate verde, 905 testes. Decisões no **item 23**, fechamento no **item 24**.

**Newra News V2.0 — Fase 7 (SEO / performance / acessibilidade)** ✅ Concluída em 2026-08-22 — **checklist da §28 fechado**

> `lib/seo.ts` virou a fonte única de URL e de metadata (canonical, `x-default`, `og:url` e os defaults que o Next **não** herda do layout); `lib/json-ld.ts` + `components/seo/json-ld.tsx` levam `Organization`, `WebSite`, `NewsArticle` e `BreadcrumbList`; a trilha visível nasceu espelhando o dado estruturado; e `/news-sitemap.xml` publica a janela de 48h do Google Notícias. A medição contra produção achou quatro defeitos que o checklist não previa — a imagem OG e o ícone do iOS inalcançáveis, `og:image`/`og:type`/`og:site_name` ausentes em toda página, e o briefing exibindo a véspera. 416 testes no web. Ver **item 25**.

**Newra News V2.0 — Fase 8 (Medição de produto)** ✅ **Concluída em 2026-08-22**, auditada em 23/08

> A fase se chamava **Monetização** e foi reescrita em 22/08/2026: **o site não exibe anúncio**. A camada de analytics saiu em três PRs (itens **26**, **27** e **28**) e ficou; o aparato de anúncio foi **removido** (item **29**). O que resta é a **tela de métricas de produto** — hoje o `ProductEvent` recebe evento e ninguém o lê.
>
> **Monetização virou planejamento** (§21 do plano): publicidade **cancelada**; newsletter patrocinada, Newra Plus e API B2B **adiados** para lançamento futuro e indeterminado. O gatilho para retomá-los é um número — **assinantes ativos e contas**, os dois persistentes —, e é a tela de métricas que o mostra.
>
> **A ingestão está no ar** desde 22/08: `POST /api/events` responde 201 em produção. O 404 anterior não era o deploy — era o `@newranews/types` não emitir JavaScript (item **30**). A tela de métricas fecha a fase no item **31**.

**Newra News V2.0 — Fase 10 (Frontend review)** ✅ Concluída em 2026-08-24 — **os sete eixos da §28 fechados**

> `review/v2-frontend`. **A 404 do site ia ao ar sem uma linha de CSS** — o `globals.css` era importado pelo layout de idioma e a rota `_not-found` da raiz não passa por ele; estava assim desde que a página existe, e estava na baseline versionada. Junto: o site **sem cabeçalho de defesa nenhum** (seis agora), a CLI do `shadcn` na árvore de produção, e quatro telas confundindo "a API não respondeu" com "não existe". Advisories de produção do web 83 → 36; 451 testes em 50 suítes → **522 em 57**. Ver **item 35**.

**Newra News V2.0 — Fase 11 (Integração geral)** ✅ Concluída em 2026-08-24 — **os oito eixos da §28 fechados**

> `review/v2-integration`, PR #135. **Quinze achados, e nenhum tem sintoma de erro** — a costura não quebra, ela combina errado e a tela continua desenhando. O maior estava à vista: **`revalidate = 3600` nas duas telas de leitura não fazia nada** (`x-vercel-cache: MISS` nas três tentativas). Junto: nenhuma chamada `fetch` do web tinha prazo, a sessão apontava para um usuário que a API não conhece, o balde de ingestão de eventos é um só para todos os leitores, e um log guardava e-mail de assinante. **O smoke E2E existe pela primeira vez** — 29 specs contra produção. 1.250 testes em 111 suítes → **1.314 em 122**. Ver **item 36**.

**Newra News V2.0 — as fases finais replanejadas** ✅ **2026-08-23**

> A "Fase 9 — Release" da §28 virou **quatro**: **9 (backend review)**, **10 (frontend review)**, **11 (integração geral)** e **12 (ajustes finos e release final)**, cada uma com inventário fechado, eixos de **segurança (`S`)** e **testes (`T`)** obrigatórios, e critério de saída. O planejamento achou quinze coisas verificadas antes de qualquer código — entre elas o site **sem nenhum cabeçalho de segurança**, o feed RSS escrevendo **no mesmo canal das instruções da IA**, e **40 advisories high** em dependências de produção. Suíte, build e produção conferidos: a Fase 9 pode abrir. Ver **item 33**.

---

## Plano de Ação — Continuar o Desenvolvimento (atualizado 2026-08-16)

> Checklist vivo do que falta. Marcar `[x]` ao concluir (referenciar commit).

### 1. Publicar o provider NewsData.io ✅

- [x] Merge dev → main + deploy no Render — main em `0bbe811` (2026-08-16), deploy automático confirmado (endpoint novo `/api/health/providers` respondendo)
- [x] Confirmar boot com `NEWSDATA_API_KEY` — validado: `GET /api/health/providers` → `{ newsdata: "ok", gemini: "ok", groq: "ok" }`

> Correção incluída neste item: provider NewsData agora trata `source_name` ausente (fallback para `source_id`/`Unknown source`) e remove o placeholder `ONLY AVAILABLE IN PAID PLANS` do tier free — commit `0bbe811`. Sem isso o `prisma.news.createMany` falhava (`Argument source is missing`) e o pipeline abortava.

### 2. Validar NewsData em produção (comparar com RSS) ✅

- [x] Dashboard após execução (2026-08-16, pipeline `06fbe642`): 491 notícias, artigo gerado (Gemini), 26,5s, 0 erros; mensal: `newsApiCount` 67 vs `rssCount` 4321 e `newsByCategory` com **as 8 categorias preenchidas** (WORLD 3484, TECHNOLOGY 345, ECONOMY 128, HEALTH 98, SCIENCE 61, SPORTS 57, POLITICS 40, ENTERTAINMENT 17)
- [x] Qualidade: pt-BR, sem duplicatas (dedup por URL no pipeline), imagens presentes. Observação: o tier free da NewsData tem ruído de bucket (alguns artigos chegam em categoria não-condizente, ex.: notícia de eleição no bucket technology) — aceitável para portfólio; possível refino futuro no pipeline
- [x] **Validação diária 2026-08-17 (pipeline automático):** o dia teve **2 execuções** — cron Vercel 08:00 BRT (news persistidas 11:00:09Z) e 2º run 08:48 BRT (news 11:48:27Z). O 1º run persistiu as notícias (Stage 4) mas **não gerou o artigo** (criado só no 2º run, 11:48:57Z — falhou entre Stages 5–7, provável Stage 6 IA; causa exata só visível nos PipelineLogs em produção, protegidos). Run final (dailyMetric): **509 notícias coletadas, artigo Gemini, 34.953ms, 0 erros**; artigo 2026-08-17 publicado no frontend (HTTP 200, conteúdo pt-BR coeso citando 15 notícias); **8 categorias preenchidas** no dia; dedup intra-run ok (509 únicas por run). Mês (ago): 4739 notícias (dedup), 17 artigos, 0 dias de falha, 8 categorias. **Qualidade:** itens da ESPN com `description`/`content` = literal `"null"` (vem do próprio feed — `<description><![CDATA[null]]></description>`); ~30% sem `imageUrl` (ESPN, InfoMoney, Olhar Digital, Folha não expõem media no RSS) — mesmo nível aceitável já documentado acima.
- [x] **Fix de duplicatas (2026-08-17):** `News.sourceUrl` agora é `@unique` no schema + `prisma.news.createMany` usa `skipDuplicates: true` (evento do Stage 4 registra quantos foram pulados); script `packages/database/prisma/cleanup-news-duplicates.ts` (com dry-run via `DRY_RUN=true`) para remover linhas duplicadas pré-existentes **antes** do `prisma db push` (a constraint falha se ainda houver duplicatas); docs em `docs/setup.md` (seção 4 + troubleshooting); 1 teste novo no pipeline (suíte API: 333 → **334**); typecheck limpo (turbo + database). **Aplicado em produção (2026-08-17):** commit `24ba329` push na `main` → deploy Render concluído; cleanup no Neon removeu **3737 linhas duplicadas** (8597 → 4860 notícias, 1202 URLs com duplicata — acumuladas de runs duplos) e `prisma db push --accept-data-loss` aplicou a constraint única — verificado via API: **0 URLs duplicadas** no feed.
- [x] **Root cause do run 1 de 17/08 (investigado via `/api/dev/logs`):** run `2797f6ab` (11:00:00Z, cron 08:00 BRT) falhou no **Stage 6** com `Groq API error: 404 Not Found` (errorStage 6, provider groq). Sequência: coletou 611 (rss 543 + newsdata 68) → dedup 599 → persistiu 599 → selecionou 15 → **Gemini falhou (erro transitório não persistido — o `ai.service` só loga no console) → fallback Groq deu 404**. Causa do 404: o Groq **deprecou `llama-3.1-8b-instant` com shutdown em 16/08/2026** (substituto oficial: `openai/gpt-oss-20b` — fonte: console.groq.com/docs/deprecations) — o fallback estava morto desde ontem. Run 2 (`29e5a221`, 11:48:22Z / 08:48 BRT — sem gatilho agendado nesse horário, retry manual via painel admin/curl) rodou com Gemini OK: 521 → 509, artigo 11:48:57Z, newsletter 1/1, 35s, SUCCESS. **Ações recomendadas:** (a) trocar `GROQ_MODEL` para `openai/gpt-oss-20b` em `render.yaml`/env.example/docs/.env — sem isso o fallback continua 404; (b) persistir o erro primário da Gemini no fallback (observabilidade); (c) opcional: retry/backoff na Gemini p/ erros transitórios (429/5xx). O PipelineLog não registra a origem do trigger (cron vs admin) — possível melhoria futura.
- [x] **Fix do fallback Groq (2026-08-17):** `GROQ_MODEL` trocado de `llama-3.1-8b-instant` para **`openai/gpt-oss-20b`** (substituto oficial após o shutdown do Groq em 16/08/2026) em todos os pontos: default do código (`apps/api/src/config/env.ts`), `apps/api/.env.example`, `render.yaml` (produção — aplica no próximo deploy do Render), `docs/setup.md`, `.env` local e stubs de testes (9 arquivos). Sem isso o fallback retornava 404 e qualquer falha transitória da Gemini derrubava o pipeline. Suíte API + typecheck verdes. **Em produção:** deployado junto do commit `24ba329` (render.yaml). **Confirmado (2026-08-17):** dashboard do Render sem `GROQ_MODEL` manual (só a `GROQ_API_KEY`, que é `sync: false` no render.yaml) → vale o `value: openai/gpt-oss-20b` do blueprint; e mesmo que a env não existisse, o default do código (`env.ts`) já é o modelo novo — dupla garantia, sem ação manual necessária. **Validado ao vivo (2026-08-17):** chave Groq de produção + `openai/gpt-oss-20b` → HTTP 200 (resposta OK); `llama-3.1-8b-instant` → HTTP 404 (confirmando o shutdown); idempotência OK (trigger manual retornou o run das 11:48 sem 3º run); `createMany` com `skipDuplicates` → count 0 e sem skip → P2002 no Neon.
- [x] **Observabilidade do fallback de IA (2026-08-17):** agora o `ai.service` carrega o erro primário da Gemini no erro final do Groq (`withPrimaryError`), e o pipeline registra **os dois** no `PipelineLog` quando o fallback também falha — evento `WARN 'Primary provider failed before fallback'` (com provider/statusCode da Gemini) + `ERROR` final (Groq), e `errorDetail.primaryError` no JSON do log (dashboard dev mostra ambos). Antes só o erro do fallback ficava registrado (no run de 17/08, o 404 do Groq escondia a falha transitória da Gemini que o causou). **2 testes novos** (ai.service: erro carrega o primário; pipeline: WARN+ERROR+primaryError no errorDetail); suíte API: 334 → **336**; typecheck limpo. **Em produção:** deployado junto do commit `24ba329`.
- [x] **Retry com backoff nos providers de IA (2026-08-17):** `gemini.provider` e `groq.provider` agora tentam **3x** com backoff exponencial (1s/2s + jitter até 500ms) em erros **transitórios** — HTTP 429, 5xx e timeout (AbortError) — antes de desistir (a Gemini cai no fallback Groq só depois de esgotar as tentativas; o Groq ganhou também timeout de 60s, que não tinha). Erros permanentes (400/404, etc.) não retentam. **Retry-After respeitado (2026-08-17):** quando a resposta 429/5xx traz o header `Retry-After` (delta-seconds ou HTTP-date), o delay usa o valor do servidor em vez do backoff fixo, com **teto de 30s** para não travar o pipeline (o fallback existe justamente para não esperar demais). Lógica centralizada no `ai-utils.ts`: `withRetry`, `isTransientApiError`, `sleep`, `parseRetryAfterMs` e `attachRetryAfter` (que anexa o delay ao erro no provider) — mesmo padrão nos dois providers. Isso ataca a causa-raiz do run de 17/08: uma falha momentânea da Gemini derrubava o pipeline direto no fallback. **10 testes novos nesta rodada** (4 de parse do Retry-After + 3 de attach + 2 no Gemini + 1 no Groq); suíte API: 346 → **356**; typecheck limpo. **Ainda não deployado** — entra no próximo push para a `main`.

### 3. Endpoint de diagnóstico de chaves ✅

- [x] `GET /api/health/providers` (protegido com `JOB_SECRET`) testando ao vivo NewsData, Gemini e Groq — resposta `{ newsdata: "ok"|"invalid", gemini: "...", groq: "..." }`
- [x] Testes Vitest (26 novos: service + rota) + documentação em `docs/api.md`

### 4. Classificador de categorias RSS ✅

- [x] Classificação por palavras-chave (título/descrição → Category) para feeds sem categoria (hoje 4 de 5 caem em WORLD) — `services/category-classifier.service.ts`, peso 2 no título / 1 na descrição, sem acentos, fallback WORLD
- [x] Expandir `rss-sources.ts` com feeds especializados (economia: InfoMoney, Valor; esportes: ESPN Brasil, Trivela; ciência: Olhar Digital, Superinteressante; saúde: Veja Saúde, Drauzio Varella — URLs verificadas como RSS válido)
- [x] Testes do classificador (14 unit) + integração no provider RSS (16 testes novos no total)

### 5. Medição (critérios de sucesso do PRD §18) ✅

- [x] Cobertura de testes do backend >70% — medido 2026-08-16: 94,33% linhas / 91,91% statements / 94,73% funções / 94,33% branches; threshold 70 em `apps/api/vitest.config.ts` + passo `test:coverage` no CI (`ci.yml`, `turbo test:coverage`)
- [x] Lighthouse >90 — auditado contra produção 2026-08-16 (mobile, via Lighthouse real): **Performance 96 · Accessibility 96 · Best Practices 96 · SEO 100**; `.lighthouserc.json` + workflow `lighthouse.yml` (semanal + manual) falham se qualquer categoria < 90

### 6. Documentação (Fase 5) ✅

- [x] `docs/setup.md` — guia completo: pré-requisitos, 3 arquivos de env (com tabelas), Docker/Postgres, dev, testes, trigger manual do pipeline, troubleshooting e deploy
- [x] Diagramas Mermaid — 4 criados em `docs/diagrams/` (system-architecture, er-diagram, pipeline-sequence, data-flow) alinhados ao PRD §§3.1–3.3 e à implementação real (dedup por sourceUrl, NewsData.io, classificador)
- [x] README final — features, screenshots reais (docs/screenshots/: home, news, article), stack, quick start, scripts, pipeline, docs e URLs de produção

### 7. Polish UI/UX (Fase 5) ✅

- [x] Dark mode — base CSS já existia (variáveis `.dark` + `@custom-variant`); adicionado mecanismo completo: script anti-FOUC (`theme-init`), toggle no header (`theme-toggle`, Sun/Moon, persiste em localStorage com fallback para preferência do sistema), brand colors tema-aware (variaveis `--brand-*`) e correção de `bg-white`/`hover:text-brand-900` (invisivel no dark) em header/navbar/paginas
- [x] Animações e micro-interações — fade-in-up no hero do artigo (com `motion-reduce:animate-none`), hover lift + sombra nos cards de noticia (imagem ja tinha scale no hover)
- [x] Testes no frontend (eram zero) — Vitest + React Testing Library + jsdom: 14 testes (format, api client, NewsCard, ThemeToggle) em 4 suites; `pnpm test` via turbo cobre api + web; corrigido também lint do web (faltava `eslint-plugin-import` declarado)

### 8. Pós-MVP (depois do core polido)

- [x] **Dashboard de métricas no frontend** (a API `/api/metrics/*` já existe pronta) — página `/dashboard` (ISR 1h) com resumo do dia (notícias, artigo, IA, duração, erros), últimos 7 dias (média/dia, artigos, taxa de sucesso, duração média), distribuição por categoria e uso de IA (barras com cores do tema) e últimos 30 dias; client com TanStack Query + skeletons (`loading.tsx`/`DashboardSkeleton`) e error boundary (`error.tsx`); link "Métricas" na navbar; tipos compartilhados em `packages/types/src/metrics.ts`; helpers de formatação em `lib/format.ts`; **11 testes novos no web** (format, api client, DashboardClient)
  - **Validado localmente (2026-08-15):** API + web no ar, `/dashboard` renderizando com dados reais; encontrado e corrigido um **bug pré-existente de hidratação** no `ThemeToggle` (Item 7): o estado inicial lia a classe `.dark` no cliente, divergindo do HTML do servidor em dark mode (erro de hydration em todas as páginas). Fix: estado inicial neutro + sincronização idempotente no mount + persistência apenas no clique; teste de regressão adicionado (26 testes web)
- [ ] Newsletter com o artigo diário — **implementada até o frontend** (plano em `docs/newsletter-plan.md`, passos 1–5): modelos `Subscriber` + `NewsletterLog` + enum no Prisma; provider Resend; service `newsletter.service`; rotas subscribe/unsubscribe/send; **estágio 7.5 no pipeline** (não-crítico, idempotente via `NewsletterLog.date`); **frontend**: form de inscrição no footer (`SubscribeForm` com validação e estados) + página `/newsletter/unsubscribe` (cancelado/inválido, noindex); **36 testes novos** (provider + service + rotas + pipeline + web) e fluxo completo validado localmente (inscrever → unsubscribe → reativar). **Docs atualizadas (2026-08-16):** envs + painel dev no `setup.md`, números no `presentation.md`. **Deploy em produção validado (2026-08-16):** release publicado (merge dev → main, `4dc87df`; deploy automático Render/Vercel confirmado); schema aplicado ao Neon via `prisma db push` (o build do Render não aplica schema — tabelas `User`/`Favorite`/`Subscriber`/`NewsletterLog`/`PipelineEvent` estavam faltando e quebravam o upsert de auth e a newsletter); envs da newsletter no Render (`RESEND_API_KEY`, `SITE_URL`, `NEWSLETTER_FROM`) e de auth no Vercel/Render (`NEXTAUTH_SECRET`/`NEXTAUTH_URL`, `AUTH_JWT_SECRET` idêntico nos dois, `ADMIN_EMAILS`, `CORS_ORIGIN`); login GitHub real em produção criando `User` com role `ADMIN` (validado no banco Neon); envio da newsletter validado: `POST /api/newsletter/send` → `{total:1, sent:1, failed:0}` em modo de teste (`onboarding@resend.dev` — Resend entrega apenas para o e-mail da conta; assinante de teste `pedrolevidiass@gmail.com`). **Falta:** domínio próprio → verificar no Resend e trocar `NEWSLETTER_FROM` para o domínio (envio real para qualquer assinante)
- [x] Autenticação/favoritos, i18n, painel admin — plano em `docs/post-mvp-plan.md` (P1 auth+favoritos → P2 i18n → P3 admin após Item 9; decisões: Google+GitHub, cookie de locale). **P1.1 + P1.2 concluídos (2026-08-16):** modelo `User` + enum `UserRole` (Prisma); next-auth v4 (Google/GitHub, sessão JWT); **plugin de auth JWT na API** (`AUTH_JWT_SECRET` compartilhado web↔api, `src/plugins/auth.ts` + `utils/jwt.ts`); rota `POST /api/auth/upsert` (cria/atualiza usuário no signIn, role por `ADMIN_EMAILS`, aceita name/image nulos dos OAuth providers — bug real achado no smoke test); `AuthButton` no header (Entrar/Sair), `SessionProvider` + tipos de sessão; **18 testes novos** (12 API: jwt + upsert; 6 web: jwt util + AuthButton) e smoke test local do fluxo JWT (200/401/401) validado. **P1.3 concluído (2026-08-16):** modelo `Favorite` (`userId+newsId` unique, sem FK — padrão do schema) + `favorite.service` (list com join manual em News, add idempotente via upsert com 404 p/ notícia inexistente, remove com 404 p/ favorito inexistente) + rotas `GET/POST/DELETE /api/favorites` (JWT obrigatório) + tipos compartilhados `Favorite`/`FavoriteWithNews` em `packages/types`; **14 testes novos** (7 rotas + 7 service) e smoke test real do fluxo (add→idempotente→list com notícia embutida→404s→delete→401) validado. **P1.4 concluído (2026-08-16):** **rotas proxy no Next** (`app/api/favorites` + `[newsId]`) que leem a sessão do next-auth e assinam o JWT server-side (o browser nunca vê o `AUTH_JWT_SECRET`); `FavoriteButton` (heart) no `NewsCard` e no `NewsDetail` com toggle otimista (TanStack Query) e redirect para sign-in quando deslogado; página `/favorites` protegida (redirect p/ sign-in com callbackUrl) com lista, skeleton, erro+retry e estado vazio; link "Favoritos" no navbar só quando logado; **16 testes novos** (3 api client + 4 FavoriteButton + 4 FavoritesList + 5 rotas proxy). Validado no preview: hearts em todos os cards, clique deslogado → signIn, `/favorites` → redirect, console limpo. **P1 completo** — auth + favoritos ponta a ponta. **P2 concluído (2026-08-16)** — i18n pt/en com next-intl 3.26: `i18n/request.ts` resolve o locale do cookie `locale` (default `pt-BR`); `middleware.ts` garante o cookie na primeira visita; `messages/pt-BR.json` + `messages/en.json` com todas as strings de UI; `NextIntlClientProvider` no layout + `html lang` dinâmico + metadata localizada (`generateMetadata` com `getTranslations`); **seletor de idioma (PT/EN) no header** (`LocaleSwitcher`, grava cookie + `router.refresh()`); componentes client usam `useTranslations`/`useLocale`, server components usam `getTranslations`/`getLocale`; datas/números localizados (`formatDate`/`formatArticleDate`/`formatCount` com locale, `toDateFormatLocale` em `lib/i18n.ts`); categorias via chaves `categories.*`; **64 testes no web** (+10 novos: paridade de chaves pt/en, namespaces usados existem nos 2 JSONs, render pt/en, LocaleSwitcher); validado em produção local (curl + preview): pt-BR/en, `lang` correto, datas "15 de ago. de 2026" ↔ "Aug 15, 2026", plurais ICU ("8 fontes consultadas" ↔ "8 sources consulted"). **P2.3 — migração p/ rotas com prefixo (2026-08-16):** `/pt-BR` `/en` (`localePrefix: 'always'`); `i18n/routing.ts` + `i18n/navigation.ts` (Link/`usePathname`/`useRouter` com prefixo), `setRequestLocale` + `generateStaticParams`, páginas movidas para `app/[locale]/`, root layout pass-through (`app/layout.tsx` só repassa children), sitemap/hreflang por idioma, LocaleSwitcher com `router.replace(pathname, {locale})`. **ISR restaurado:** `● SSG` com `revalidate: 3600` por idioma (o cookie sozinho tornava tudo dinâmico — trade-off anterior revertido). **Bug de hidratação encontrado e corrigido:** `app/loading.tsx`/`app/error.tsx` na raiz criavam boundaries fora do `<html>` (root pass-through) e quebravam a hidratação ("Only one element on document allowed") — removidos; o `not-found.tsx` raiz agora renderiza `<html>`/`<body>` próprios (padrão do exemplo oficial do next-intl). **65 testes web verdes** (+teste de link localizado no NewsCard); validado em dev e produção: hidratação limpa, troca PT/EN client-side, redirect `/` → `/pt-BR`, sitemap com os 2 idiomas, 404 localizado. **Follow-ups (2026-08-16):** (a) **hreflang completo** — `alternates.languages` em todas as `generateMetadata`, inclusive nas dinâmicas `news/[id]` e `article/[date]` (id/data no path) e nas noindex (`favorites`, `unsubscribe`); validado no HTML renderizado; (b) **revalidação on-demand** — `/api/cron/daily-news` chama `revalidatePath('/[locale]', 'layout')` + `revalidatePath('/sitemap.xml')` após o trigger do pipeline, regenerando o HTML estático dos dois idiomas sem esperar os 3600s. **Detalhe importante:** o cache do Next grava as tags com o padrão literal da rota (`_N_T_/[locale]/layout`), então revalidar por caminho resolvido (`/pt-BR`) **não funciona** — o padrão `/[locale]` é obrigatório (validado localmente: manifest de tags + re-render bloqueante ~5–14× mais lento que o HIT após o cron, em ambos os idiomas). **Testes de regressão adicionados (2026-08-16):** `tests/routes/daily-news-api.test.ts` com **7 testes** — sucesso: `revalidatePath` chamado com `('/[locale]', 'layout')` (cobre os dois idiomas) + `('/sitemap.xml')`; ausência em 5 cenários de falha (401 sem/errado `CRON_SECRET`, 500 sem `BACKEND_JOB_URL`, 502 do backend, 500 no fetch). Suíte web: **72 testes** (65 → 72). **P3 — painel admin concluído (2026-08-16):** `DELETE /api/news/:id` na API (authPlugin + `role === 'ADMIN'` no JWT, `ForbiddenError` novo 403, 401/403/404); página `/admin` localizada (`/pt-BR/admin`, `/en/admin`, noindex) protegida por sessão + role — redirect p/ sign-in deslogado, tela de acesso restrito p/ não-admin; `AdminPanel` (client): botão "Executar pipeline" via `/api/admin/run-pipeline` (valida sessão + role server-side e **reusa o handler do cron** com `CRON_SECRET` — o browser nunca vê o secret) e lista das últimas 20 notícias com remoção via `/api/admin/news/:id` (assina JWT com role); link "Admin" no navbar só p/ ADMIN; tipos `RunPipelineResult`/`DeleteNewsResult` em `packages/types`; strings `nav.admin`/`admin.*`/`metadata.admin` em pt-BR e en. **25 testes novos** (8 API news-admin + 17 web: 8 rotas proxy, 3 api client, 6 AdminPanel). Suíte web: **89 testes** (72 → 89); API: 330. **Fix de bug latente encontrado na validação:** páginas protegidas (`/admin` e também `/favorites`, do P1) eram prerenderizadas como SSG com o `redirect()` "assado" no HTML estático (em dev: `x-nextjs-cache: HIT` + meta-refresh p/ sign-in **mesmo com sessão válida**) — usuários logados seriam redirecionados ao sign-in para sempre. Correção: `export const dynamic = 'force-dynamic'` nas duas páginas. Validado ao vivo com sessão forjada (JWE do next-auth): admin → painel renderiza, user → "Acesso restrito", anônimo → redirect p/ sign-in (comportamento do P1 preservado). Trigger do painel validado ponta a ponta: `POST /api/admin/run-pipeline` → `success:true, started, revalidated:true` e o run novo falhou na etapa 6 (chaves locais inválidas) com eventos INFO 1–5 + ERROR na 6 e `errorStage: 6` — integração P3 ↔ Item 9 confirmada. **Fix de UX no sign-in (2026-08-16):** com `pages.signIn = '/'` no `authOptions`, o `signIn()` sem provider (botão "Entrar" do header e o heart deslogado) caía num loop `/?callbackUrl=...` em vez de abrir a escolha de provider. Correção: página própria localizada `app/[locale]/signin` (`pages.signIn = '/signin'`) com botões Google/GitHub (`SignInForm`, lucide `Chrome`/`Github`), exibição de erro do OAuth via `?error=` (ex.: `OAuthSignin` quando o provider não está configurado), link de volta à home e callbackUrl preservado; redirects das páginas protegidas (`/admin`, `/favorites`) agora apontam direto para `/signin?callbackUrl=...` (o middleware do next-intl localiza e preserva o query). **3 testes novos** (`sign-in-form.test.tsx`); suíte web: **92 testes** (89 → 92). Validado no preview: página renderiza localizada, clique em "Continuar com Google" inicia o fluxo OAuth real (`/api/auth/callback/google`) e o erro aparece no alert quando o provider não está configurado; anônimo em `/pt-BR/admin` → `/pt-BR/signin?callbackUrl=...`. **Bug de CORS em produção (2026-08-17):** o painel admin carregava, mas a lista "Últimas notícias" falhava ("Não foi possível carregar as notícias") — o mesmo para qualquer chamada client-side à API (ex.: inscrição da newsletter no footer). Causa: `CORS_ORIGIN` no Render com **barra final** (`https://newra-news-web.vercel.app/`) — o browser compara o header `Origin` byte a byte com `Access-Control-Allow-Origin`, e a barra fazia o match falhar → resposta bloqueada (auth não quebrava porque as chamadas são server-side). Fix: normalização no schema do env (`apps/api/src/config/env.ts` — `.transform()` remove barras finais, fonte única para todos os consumidores do `CORS_ORIGIN`); **3 testes novos** em `tests/config/env.test.ts` (remove 1 barra, remove várias, mantém sem barra); suíte API: 330 → **333**; typecheck limpo. Commit `6b7174f`. Validado em produção após redeploy: `access-control-allow-origin: https://newra-news-web.vercel.app` (sem barra) no GET e no preflight OPTIONS; painel com a lista carregando (7.991 notícias). A env no Render segue com a barra — o código agora corrige sozinho em qualquer deploy futuro.

### 9. Dashboard de logs e erros do pipeline (dev-only) — Observabilidade

> Contexto: hoje, diagnosticar falhas da pipeline exige caçar `console.warn/error`
> não estruturados no painel do Render ou consultar endpoints isolados
> (`/api/jobs/:pipelineId`, `/api/health/providers`). Este item centraliza logs e erros
> num painel privado do dev.
> **Não conflita com o item 8:** lá é um dashboard **público de métricas de negócio** no
> frontend (portfólio); aqui é **observabilidade** (logs e erros da pipeline) no backend,
> protegida por `JOB_SECRET` e sem exposição ao público.

- [x] Modelo `PipelineEvent` no Prisma: registra cada evento da pipeline (pipelineLogId, Stage 1–9, nível info/warn/error, mensagem, contexto JSON, createdAt) — substitui os `console.warn/error` soltos (stage `Float` p/ suportar 7.5 da newsletter; cascade com PipelineLog)
- [x] Enriquecer `PipelineLog`: etapa da falha (`errorStage`) + erro estruturado (`errorDetail` JSON com message/provider/statusCode, inferido da mensagem dos providers) — `error` string mantida como legado
- [x] Endpoints protegidos com `JOB_SECRET` (prefixo `/api/dev`): `GET /api/dev/logs` (últimos runs + erros recentes, filtros status/since/limit) e `GET /api/dev/logs/:pipelineId` (detalhe completo com eventos por etapa)
- [x] Página HTML servida pela API em `/dev/dashboard` (protegida por `JOB_SECRET` via header ou `?secret=`, rate limit 60/min): histórico de runs (status, duração, contagens, etapa da falha, erro), erros recentes e status dos providers (reusa `checkAllProviders` do item 3); auto-refresh 30s, HTML auto-contido e escapado
- [x] Testes Vitest (service `pipeline-event` 12 + rotas `dev` 17 + pipeline 3 novos = **32 novos**) + documentação em `docs/api.md`
- **Validado (2026-08-16):** schema aplicado via `prisma db push` (migrations são gitignored no projeto); suíte completa verde (**394 testes: 322 API + 72 web**); smoke test real da API no ar: `/api/dev/logs` 401 sem/errado secret → 200 com `JOB_SECRET`, uuid inválido 400, pipeline inexistente 404, `/dev/dashboard` 401 sem secret → 200 com `?secret=`; lint e typecheck limpos; cobertura API 97% linhas (threshold 70); **validação visual no preview**: `/dev/dashboard` renderizando providers ao vivo (newsdata ok, gemini/groq invalid nesta máquina), run real FAILED com duração e "ver erro" expandindo a mensagem ("Groq API error: 401"); ajuste de CSS p/ tabelas com scroll próprio (sem overflow da página) e cores dos badges por status (ok verde / invalid vermelho / not_configured dourado)

### 10. Newra News V2.0 — redesign editorial (planejado 2026-08-19)

> Plano completo: `docs/Newra-News-V2-Frontend-Redesign-Plan.md` (versão 2.1 do documento + §40 auditoria de prontidão + §41 convenções de execução com Opus 5).
> A V2.0 transforma o portal de "feed de cards" em publicação digital: grid editorial, Daily Brief como produto, experiência de leitura, newsletter/contas e fundação para monetização.

**Concluído nesta rodada (2026-08-19):**

- [x] Plano V2.1 instalado em `docs/Newra-News-V2-Frontend-Redesign-Plan.md` (substitui o rascunho V2.0, que era superset-verificado — nada perdido)
- [x] Auditoria do repositório contra o plano → §40 (3 bloqueadores, 14 correções pontuais, 2 itens de higiene)
- [x] README reescrito no padrão open source (§36): badge de CI ativado, badge de Node corrigido para >=22, links relativos, diagrama Mermaid do pipeline, seções "Por que o Newra existe" e "Roadmap"
- [x] `CONTRIBUTING.md` criado (§36-F) com branches, Conventional Commits, convenções de código, testes, migrations e checklist de PR
- [x] §41 do plano — convenções de execução com Claude Opus 5 (effort por dificuldade, escopo fechado por branch, sem passo de verificação redundante, iteração visual nas fases de UI)

**Bloqueadores resolvidos (§40.1 do plano):**

- [x] **Migrations versionadas** — removidas do `.gitignore` (a pasta só tinha `.gitkeep`) e migration de baseline `0_init` gerada a partir do schema atual via `prisma migrate diff --from-empty --to-schema-datamodel` (215 linhas de SQL: 5 enums + 9 tabelas), sem tocar em banco nenhum
- [x] **Job de deploy de migrations** — `.github/workflows/migrate.yml`: dispara em push na `main` quando `schema.prisma` ou `migrations/**` mudam (+ `workflow_dispatch`), roda `migrate status` e depois `migrate deploy`, com `concurrency` serializando execuções. É um **no-op explícito enquanto o secret `DATABASE_URL` não existir** — o que garante a ordem correta (baseline antes do secret). Scripts raiz `db:migrate:deploy` e `db:migrate:status` adicionados (o primeiro era citado por `setup.md` mas não existia)
- [x] **Licença** — `LICENSE` MIT na raiz; badge e seção do README atualizados
- [x] **Repositório git órfão** — `apps/web/.git` removido (15.652 objetos soltos, **zero commits** — era um `git add` de 13/03 que nunca virou commit; nada recuperável perdido)
- [x] **14 divergências do plano** — corrigidas no corpo das seções afetadas (§18.1 `/api/home`, §24 `Category`, §23 rotas signin/admin + newsletter, §12/§23 Tailwind v4, §4.1 custo da migração de paleta, §37-B comando com `--`, §38-B distância real da estrutura, §26 Lighthouse como piso 96/96/96/100, §36 badges). Registro completo em §40.2
- [x] **`docs/setup.md`** — mandava aplicar schema com `prisma db push` e citava um script inexistente; agora documenta o fluxo de migrations + seção "Alterando o schema"

**Pendências — dependem de algo fora do repositório (§40.5):**

- [x] **Baseline no Neon concluído (2026-08-19)** — `migrate diff --from-url` contra o Neon retornou `-- This is an empty migration.` (schema de produção idêntico ao versionado, sem drift), `migrate resolve --applied 0_init` aplicado e `migrate status` retornando `Database schema is up to date!`. Secret `DATABASE_URL` cadastrado no GitHub com a connection string **direta** (sem `-pooler`; o endpoint pooled passa por PgBouncer em modo transaction, que não suporta os advisory locks nem o DDL do Prisma Migrate — o Render segue com a pooled). Senha do role `neondb_owner` rotacionada e atualizada nos dois destinos; produção validada ao vivo: `/api/health` 200 e `/api/news` 200 servindo 5.334 notícias do banco
- [x] **Asset de logo recebido e vetorizado (2026-08-19)** — vieram 3 PNGs de 1600px; a cor bateu exata com o `brand-600 #C94F22` da §4.1. A geometria é regular (4 stadiums de raio 112 + sparkle de raio 294, com simetria de rotação 180°), então foi **reconstruída em vetor** em vez de traçada: erro de forma de **3 px** em 768.744 px de arte na validação pixel a pixel, o resto sendo antialiasing de borda. Versionados `apps/web/public/logo/logo-mark.svg` (`#C94F22`) e `logo-mono.svg` (`currentColor`) — 633/638 bytes contra 36,7 KB do PNG. Detalhes em §40.3
- [x] **Lockup horizontal decidido (2026-08-19)** — o PNG "horizontal" entregue está **vazio à direita de x=320** (zero pixels com alpha); não havia wordmark para vetorizar. **Decisão: a V2 usa wordmark tipográfico** — `logo-mono.svg` + "Newra News" na fonte de **interface** da §5 (não na serif das headlines). Motivos: acompanha a troca de tipografia da V2 sem redesenho, o responsivo sai de graça (texto some no mobile via media query, sem segundo arquivo), e o nome continua sendo texto real — selecionável, achável no Ctrl+F e acessível sem `aria-label`. O lockup desenhado fica **adiado, não descartado**: reavaliado ao fim da Fase 2, quando a tipografia já estiver fixa — desenhar letra contra uma fonte que ainda vai mudar é mirar em alvo móvel. Ponto de reavaliação registrado no checklist da Fase 2 (§28) e detalhes em §40.3
- [ ] **Landing `/[locale]/newsletter`** — não existe hoje; entrou como entregável da Fase 2 e só depois disso entra na baseline visual da §30

### 11. V2.0 Fase 0 — Discovery técnico ✅ Concluída em 2026-08-20

> Entregáveis em `docs/v2/`. Índice em `docs/v2/README.md`. Checklist da §28 do plano fechado.

**Documentos entregues:**

- [x] **`00-diagnostico.md`** — 11 rotas de página (com estratégia de render, indexação e auth), 33 componentes, mapa de consumo das APIs pelo frontend (função → endpoint → quem chama), Lighthouse por rota, auditoria de acessibilidade, First Load JS por rota e baseline de métricas de uso
- [x] **`01-design-tokens.md`** — paleta em duas camadas (paleta fixa + semântica que inverte no tema), claro e escuro reconciliados, contraste medido par a par, mapeamento das 31 variáveis do shadcn, escala tipográfica, radius, sombra, espaço, motion e z-index
- [x] **`02-sitemap-telas.md`** — as 11 rotas cruzadas com a árvore de componentes da §23; 18 componentes que nascem, 6 renomeados, o resto só muda de estilo; que fase entrega cada tela
- [x] **`03-contratos-api.md`** — `GET /api/home`, `GET /api/trending`, `GET /api/news/:id/related` e a migration `add_daily_briefing_metadata`; tipos `EditorialStory`/`DailyBriefing`
- [x] **`04-analytics-e-slots.md`** — os 14 eventos da §18.5 com payload fechado, regras de LGPD e consentimento, mais 5 slots de anúncio com altura reservada
- [x] **`baseline-v1/`** — 42 capturas da V1 (12 rotas × 3 larguras + dark mode em 3 rotas), com o script `apps/web/scripts/capture-visual-baseline.mjs` (`pnpm visual:baseline`) para regenerar nas fases seguintes

**Decisões fechadas:**

- [x] **Tipografia: Newsreader (manchetes) + Inter (interface)** — a §5 listava opções sem escolher e o wordmark da §40.3 depende da fonte de interface. Sai o Bricolage Grotesque; a interface fica com métricas já validadas em produção, evitando trocar duas fontes de uma vez
- [x] **Destino dos 13 usos de `brand-400`/`brand-900`** — 3 padrões apenas: hover de link (9×), gradiente de fallback de imagem (2×) e fundo do rodapé (1×)

**Correções que a medição fez no próprio plano:**

- [x] **O piso "96·96·96·100" da §26 era só da home** — medindo as 5 rotas com mediana de 3 execuções: `/pt-BR` 97·96·96·100, `/pt-BR/news` 95·95·96·100, `/pt-BR/article` 97·94·96·100, `/pt-BR/about` 98·96·96·100, `/en` 98·96·96·100. O critério de aceite passa a ser a tabela por rota
- [x] **`brand-600` não passa AA para texto normal sobre `paper`** — a §4.1 verificou só sobre branco puro (4,54:1); sobre o fundo editorial `#FAF9F7` cai para 4,32:1 e sobre `brand-100` para 3,80:1. Links e texto em laranja usam `brand-700` (5,92:1)
- [x] **A §4.1 não cobria a camada semântica do shadcn** — são 31 variáveis, e 8 delas (`--sidebar-*`) são código morto: não existe componente de sidebar no projeto
- [x] **`line #E4E1DD` não serve como borda significativa** — 1,24:1 sobre `paper`, abaixo do 3:1 da WCAG 1.4.11. Token novo `line-strong #969084` (3,02:1) para bordas de controle

**Defeitos de acessibilidade identificados na V1** (causa dos scores 94–96):

- [x] `#FFFFFF` sobre `#EC6426` = **3,27:1** em 16 elementos (badges de categoria, seletor de idioma, toggle de tema, botão de favoritar) — resolvido pelo token novo (6,23:1)
- [x] `text-white/50` sobre `bg-brand-900` = **4,04:1** nos títulos de seção e no copyright do rodapé (`footer:29,48,60,74`)
- [x] `heading-order` — o grid de notícias emite `h3` sem `h2` na sequência

**Infraestrutura — dois defeitos que a §40 dava como resolvidos:**

- [x] **A migration `0_init` não replicava em banco limpo** — o `migration.sql` terminava com o banner "Update available 5.22.0 -> 7.9.1" do CLI do Prisma (10 linhas de caracteres de caixa), porque foi gerada com `migrate diff` redirecionado para arquivo e o aviso saiu junto pelo stdout. Invisível em produção: lá o baseline foi aplicado com `migrate resolve --applied`, que **marca como aplicada sem executar o SQL** — e o `migrate deploy` do workflow, pelo mesmo motivo, nunca a executa. Qualquer banco novo falhava com `syntax error at or near "┌───┐"`
- [x] **Faltava `migration_lock.toml`** — criado pelo `migrate dev`, e o baseline nasceu de um `migrate diff`. Sem ele, `migrate diff --from-migrations` não resolve o conector, ou seja: **não havia como checar drift** entre as migrations e o `schema.prisma`. Verificado em banco limpo depois da correção: `All migrations have been successfully applied` + `No difference detected`

**Workflow do Lighthouse — três defeitos silenciosos:**

- [x] auditava **só a raiz**, que redireciona para `/pt-BR` — o score era medido através de um redirect, o que penaliza performance. Agora audita as 5 rotas de URL estável (as de detalhe ficam fora de propósito: id de notícia é removido pelo cleanup e a data do artigo muda todo dia)
- [x] `numberOfRuns: 3` do `.lighthouserc.json` era **ignorado** — a action sempre repassa o próprio input `runs` (default 1) ao `lhci`. Corrigido no `with:`
- [x] o `upload-artifact` ignora caminhos ocultos por padrão, então `.lighthouseci/` subia **vazio** e os relatórios morriam com o runner. Corrigido com `include-hidden-files`, mais um passo que imprime a mediana por rota no summary do job

### 12. V2.0 Fase 0.5 — Backend editorial 🔶 Parcial em 2026-08-20

> Criada porque a revisão da Fase 0 expôs que **nenhuma fase do §28 comportava o trabalho de backend**: as Fases 1 e 2 são 100% frontend (conferido item a item) e a Fase 3 abre com `HeroStory`/`DailyBrief`/`TrendingList`, que consomem endpoints inexistentes. A lista de branches da §29 também era toda de frontend. Plano atualizado com a **Fase 0.5** e a branch `feat/v2-editorial-api`.

**Entregue — antes da Fase 1, não entre a 2 e a 3:**

- [x] **Migration `add_daily_briefing_metadata`** — `Article` ganha `generatedAt`, `promptVersion`, `modelVersion` e `status` (enum `ArticleStatus`); nova tabela `BriefingSource`. Aplicada e verificada em banco limpo (`migrate reset` → as duas migrations aplicam; `migrate diff --from-migrations` → `No difference detected`)
- [x] **Pipeline gravando a auditoria** — Stage 6 captura `generatedAt` antes da chamada à IA e loga `modelVersion`/`promptVersion`; Stage 7 grava os quatro campos **no `create` e no `update`** do upsert (sem isso um artigo regenerado manteria a auditoria do primeiro run)
- [x] **`ARTICLE_PROMPT_VERSION`** — época manual + **impressão digital sha256 do conteúdo dos dois prompts** (`v1-ebb73b75`). Versão escrita à mão que alguém esquece de subir é pior que nenhuma, porque passa a mentir sobre qual prompt gerou o artigo; com o hash, editar o texto muda a versão sozinho
- [x] **`modelVersion` é o modelo, não o provider** — `ai.service` devolve `GEMINI_MODEL`/`GROQ_MODEL` conforme quem gerou. O nome do provider não bastaria: o modelo por trás dele muda (o Groq trocou `llama-3.1-8b-instant` por `openai/gpt-oss-20b` em 08/2026)
- [x] **`BriefingSource` com campos desnormalizados** — `title`/`source`/`sourceUrl` são cópias, não join. O Stage 8 apaga `News` aos 30 dias e `Article` vive 90; com join, dois terços dos briefings retidos ficariam sem lista de fontes, que é justamente o que a §18.4 quer auditar. `newsId` é ponteiro fraco (nulável, sem FK) resolvido por `sourceUrl` — o `createMany` do Stage 4 não devolve ids. Quando não resolve, a fonte entra mesmo assim: perder o registro de auditoria é pior que perder o ponteiro
- [x] **Fontes substituídas em transação**, não acrescentadas — o artigo é upsert por data e um segundo run do dia escolhe outro conjunto; sem a remoção o briefing acumularia as fontes dos dois runs
- [x] **Endpoints de detalhe servem `sources`** ordenadas por `position`; a listagem não (seriam 15 linhas por artigo sem nada as exibindo)
- [x] **Tipos compartilhados** — `BriefingSource`, `ArticleWithSources`, enum `ArticleStatus` em `packages/types/src/article.ts`; `docs/api.md` atualizado com os campos de auditoria e o formato de `sources`
- [x] **9 testes novos** (448 → **457**): 4 no `ai.service` (modelo do Gemini, modelo do Groq no fallback, formato da versão do prompt, versão derivada do conteúdo) e 4 no pipeline (campos de auditoria no create e no update, fontes na ordem enviada à IA, `newsId` nulo quando não resolve, substituição em transação), mais 1 no `article.service` (fontes ordenadas por `position`)
- [x] **Smoke test contra o banco real** — auditoria persistida e devolvida pelo service, fontes na ordem certa com `newsId` resolvido, re-run substituindo (3 → 2, não 5) e cascade delete zerando as fontes junto com o artigo

> **Por que a migration não esperou.** Nada registrava quais notícias entravam no briefing — o Stage 5 logava só `{ count }` — e tanto `News` quanto `PipelineLog` são purgados aos 30 dias. Todo briefing gerado antes desta migration fica permanentemente sem lista de fontes, **sem backfill possível**. Como a Fase 5 exibe transparência de IA sobre um histórico de 90 dias, adiar custava dado, não só tempo.

**Entregue na branch `feat/v2-editorial-api` (2026-08-20) — ver item 16.**

### 13. V2.0 Fase 1 — Foundation ✅ Concluída em 2026-08-20

> Branch `feat/v2-design-foundation` (§29). A fase troca os tokens globalmente: a partir daqui a V1 visual deixa de existir e a referência é `docs/v2/baseline-v1/`.

- [x] **`styles/tokens.css`** — paleta (camada 1) + semântica (camada 2) + `@theme inline`, importado pelo `globals.css` antes de qualquer regra. O `globals.css` caiu de ~160 para 44 linhas: só imports, a animação e as regras de base
- [x] **A camada 1 ficou fora do `@theme`, de propósito** — `bg-brand-600` deixou de ser uma classe válida, então a regra "componentes usam só a semântica" passou a ser mecânica em vez de convenção. O preço é que uma classe de camada 1 não quebra o build, só não pinta; por isso existe o teste de guarda
- [x] **57 usos de classe de marca migrados** — os 13 de `brand-400`/`brand-900` mapeados na §5, mais os 44 de `brand-600`/`brand-100` que mantinham o nome e passaram a ser consumidos pela semântica
- [x] **Dois `hover:text-brand-700` que nunca funcionaram** (`admin/page.tsx`, `sign-in-form.tsx`) — `brand-700` não existia como token na V1. Achados pela migração, não por bug report
- [x] **As 16 falhas de AA de branco sobre laranja somem na origem** — `--primary` virou `brand-700` (6,23:1), e os `<Badge className='bg-brand-600 text-white'>` viraram `<Badge>` sem override
- [x] **`text-white/50` do rodapé** (4,04:1) — títulos de seção passaram a `text-on-brand` sólido e a linha de copyright a `/70`. Ganhou hierarquia junto com o contraste
- [x] **Tipografia** — Newsreader no lugar do Bricolage Grotesque; Inter fica. Escala nomeada por papel (`text-display`, `text-h1`…`text-overline`) com `clamp()`, sem breakpoint novo
- [x] **Forma, ritmo, motion e camadas** — radius de 5 níveis (botão/input 8px, card 12px, badge pill), sombra só em overlay, `--spacing-section|block|gutter`, `container-editorial`, `duration-*`/`ease-*` e `z-*`. `prefers-reduced-motion` virou regra global
- [x] **As 8 variáveis `--sidebar-*` apagadas** e `--chart-1..5` com rampa de matiz variado — as 10 cores medidas contra o trilho da barra nos dois temas
- [x] **`components/editorial/`** — `ArticleMeta`, `SourceBadge` e `ReadingTime` (§11 do plano), adotados por `news-card` e `news-detail`. Mais `readingTimeFromText` em `lib/format.ts`, porque o `readingTimeMinutes` do contrato da §24 só chega na branch `feat/v2-editorial-api`
- [x] **`scripts/check-contrast.mjs`** (`pnpm --filter @newranews/web contrast:check`) — mede os 53 pares lendo o próprio `tokens.css`, incluindo as composições de opacidade. Reproduziu todos os números da §4 e **achou um caso que o documento não previa**: `danger-400` dá 3,61:1 sobre `brand-950`, a superfície escura do rodapé. Acrescentado `danger-300 #F79A90` (5,01:1)
- [x] **22 testes novos (458 → 480)** — `article-meta.test.tsx` (8), `readingTimeFromText` (4) e `design-tokens.test.ts` (7): este último varre `app/` e `components/` proibindo camada 1, opacidade sobre `--text-muted`, cor crua do Tailwind e sombra fora dos overlays, e confere que toda utility de cor aponta para variável declarada
- [x] **Convenções registradas em `apps/web/CLAUDE.md`** — a tabela papel → classe é o que as Fases 2–7 vão consultar
- [x] **Revisão da própria fase** — build, lint, typecheck e 477 testes passavam com **4 defeitos dentro**: `??` no lugar de `||` em `ArticleMeta` (com `source: ''` a data e o tempo de leitura sumiam junto), ativo e hover com o mesmo `bg-surface-accent` na nav mobile (a V1 distinguia em dois níveis e a tradução perdeu um), `z-base` (0) num scrim — traduzir `z-40` pelo token de valor mais próximo é o inverso do que a tabela da §8 quer — e `--radius-xl`/`--radius-2xl` aliasados para 12px em vez de as 29 classes serem migradas. Todos corrigidos; o do `??` tem teste de regressão verificado (falha com `??`, passa com `||`), e radius e duração viraram invariante de suíte. Registro em `docs/v2/01-design-tokens.md` §11.4

**Pendências fechadas em 2026-08-20, depois do merge:**

- [x] **Lighthouse por rota** — rodado contra produção pelo mesmo workflow da §3.1 ([run 32420796553](https://github.com/tavinholoco/newra-news/actions/runs/32420796553), depois da correção do kicker). **A acessibilidade sobe nas cinco rotas:** `/pt-BR` 96→**100**, `/en` 96→**100**, `/about` 96→**100**, `/news` 95→98, `/article` 94→98. As três de 100 não têm **nenhuma** auditoria reprovando; nas outras duas sobra só o `heading-order`, que é estrutura semântica e cabe à Fase 3. **`color-contrast` desapareceu das cinco rotas** — era ele que segurava os scores em 94–96 na V1. Performance de pé (`/news` +3; duas rotas 1 ponto abaixo, dentro do ruído). Tabela completa em `docs/v2/01-design-tokens.md` §12
- [x] **A medição achou um erro da própria Fase 1** — a home continuava reprovando em `color-contrast`: o kicker "ARTIGO DO DIA" do `article-card` foi migrado para `text-brand-accent` (= `brand-600`), que sobre `surface-accent` dá 4,21:1 — passa os 3:1 de ícone e reprova os 4,5:1 de texto. O elemento tinha ícone **e** texto na mesma linha, e eu classifiquei a linha como ícone, inclusive no `check-contrast.mjs`. Corrigido para `text-link` (5,77:1); o par de texto entrou no script
- [x] **Baseline visual da V2** — 39 capturas em `docs/v2/baseline-v2/`, tiradas **de produção** em vez do seed local (o seed não tem imagens de notícia, o que exagerava a saturação da V1). São 3 a menos que a V1 porque as do dashboard saíram junto com a rota

**Em aberto, sem bloquear a Fase 2:**
- [ ] **A escala tipográfica e o `container-editorial` ainda não são usados** — as páginas seguem com `max-w-7xl px-4 sm:px-6 lg:px-8`. Trocar contêiner e hierarquia é reflow, que é a Fase 2/3
- [ ] **`heading-order` do grid de notícias** continua quebrado (§3.3 do diagnóstico) — é estrutura semântica, corrigida na reorganização editorial da Fase 3

### 14. Métricas do pipeline restritas a ADMIN ✅ 2026-08-20

> Branch `feat/admin-only-metrics`, empilhada sobre `feat/v2-design-foundation`. Métrica de pipeline — volume coletado, provider de IA que respondeu, duração da execução, dias com falha — é **operação do projeto**, não conteúdo editorial. Expor a saúde interna do sistema para o leitor anônimo não tem função de produto e conta mais do que precisa a quem estiver sondando.

- [x] **Página movida** — `/[locale]/dashboard` → `/[locale]/admin/metrics`, `noindex`, atrás de sessão + role ADMIN
- [x] **O guard passou para `app/[locale]/admin/layout.tsx`** — junto do `force-dynamic`. Assim "tudo sob `/admin` é só para ADMIN" é garantia estrutural, e uma página nova não depende de alguém lembrar de repetir a verificação. O `/admin/page.tsx` deixou de carregar a sua cópia. **Verificado no `prerender-manifest.json`: nenhuma rota de `/admin` é prerenderizada** — o bug histórico de o `redirect()` ser assado no HTML estático não volta
- [x] **`GET /api/metrics/dashboard` passou a exigir JWT com role ADMIN** — esconder só a página seria cosmético: o dado ficaria a um `curl` de distância. Rota nova em `routes/metrics/admin.ts` com `authPlugin` encapsulado, mesmo desenho do `DELETE /news/:id`. `/weekly` e `/monthly` seguem públicas
- [x] **Rota proxy `/api/admin/metrics`** — o browser não tem o `AUTH_JWT_SECRET`; a rota lê a sessão do next-auth, confere o role e assina o token server-side. `getDashboardMetrics` saiu do bloco público de `lib/api.ts` e passou a usar `fetchWebApi`
- [x] **A página deixou de buscar no servidor** — não há mais SSR de métricas porque o token é assinado pelo proxy; o `DashboardClient` busca no cliente e mostra o `DashboardSkeleton`. É `noindex` e atrás de sessão, então não há SEO a perder
- [x] **Redirect 308 de `/[locale]/dashboard`** — a URL antiga estava no sitemap; o `next.config.js` mantém link antigo funcionando e deixa o buscador reconciliar
- [x] **Saiu do `sitemap.ts`, do menu público (`NAV_LINKS`) e da baseline visual** — entrou no bloco de links que só aparece para ADMIN, ao lado de "Admin"
- [x] **Bug achado no caminho:** o `isActive` da navbar usava `startsWith`, então em `/admin/metrics` os itens "Admin" e "Métricas" ficavam **os dois** marcados como ativos. Passou a vencer o href mais longo que casa — item pai segue ativo em rota de detalhe (`/article/[date]`) sem competir com um filho que também está no menu
- [x] **9 testes novos (480 → 489)** — 3 na API (401 sem token, 401 com token inválido, 403 para não-admin) e 6 no `navbar.test.tsx`, que não existia: visibilidade por role e as quatro combinações de link ativo
- [x] **Plano inteiro atualizado** — §23 (estrutura + nota), §28 Fase 6, §30 (rotas da baseline), §19, §2.2 do plano mestre; `docs/v2/02-sitemap-telas.md` (árvore, ficha da tela, tabela de fases, cobertura da baseline); nota datada em `docs/v2/00-diagnostico.md`, que é retrato do commit `8827d3c` e não foi reescrito; `docs/api.md`, `docs/architecture.md`, `README.md`, `apps/web/CLAUDE.md` e o script de captura visual

### 15. V2.0 Fase 2 — Shell ✅ Concluída em 2026-08-20

> Branch `feat/v2-header` (§29). A V1 empilhava marca, idioma, tema, sessão e navegação numa faixa única de 64 px. A §10 separa informação de sistema de navegação editorial, em três linhas.

**M0 — o acoplamento que precisava sair primeiro**

- [x] **A altura do header estava fixa em três lugares** (`h-16` no header, `top-16` no menu mobile, `calc(100vh-4rem)` no `<main>`) e um masthead de três linhas quebraria os três. Resolvido **estruturalmente, não com um token**: o `<body>` virou coluna flex com `flex-1` no `<main>`, e o menu mobile se ancora por `absolute top-full` dentro do header. Nenhum número mágico sobrou, e nada precisa ser remedido quando o masthead mudar de altura

**M1 — marca**

- [x] **`layout/logo.tsx`** — marca em SVG inline (`currentColor`, para herdar a cor no rodapé escuro, coisa que um `<img>` não faz) + wordmark **tipográfico** (§40.3-A). Variantes `full`/`mark`/`responsive`; no mobile o wordmark some e a marca fica, com `sr-only` cobrindo o nome acessível
- [x] **Derivados do vetor, sem asset novo** — `app/icon.svg` (com safe area: o `viewBox` justo cola na borda a 16 px), `app/apple-icon.tsx` (180×180, gerado em vez de PNG versionado) e `opengraph-image` na paleta da V2 — era um gradiente slate `#0f172a`, fora da marca

**M2 — masthead em três linhas**

- [x] **`top-bar`** — data, edição, newsletter, idioma, tema, sessão. A data é renderizada **no cliente**: no servidor seria o dia do servidor, e o mismatch quebraria a hidratação
- [x] **`masthead`** — marca, navegação secundária e busca; no mobile vira o header compacto
- [x] **`editorial-nav`** — a faixa de assuntos, em todas as telas, com scroll horizontal no mobile e sublinhado de seção como indicador (§12: parecer editoria, não pílula de app)
- [x] **`mobile-nav`** — painel com busca, links por sessão/role, idioma e tema; fecha no Esc e prende o scroll do body
- [x] **`masthead-search`** — `<form role="search">` de verdade, que submete para `/news?search=`

**M3/M4 — rodapé, bloco de newsletter e landing**

- [x] **Rodapé** no ritmo dos tokens (`container-editorial`, `py-section`, escala tipográfica) e com o logo no lugar do texto solto
- [x] **`monetization/newsletter-cta`** — a manchete da §20, a frequência declarada e o que acontece com o e-mail
- [x] **`/[locale]/newsletter`** — a única rota nova da V2 (§23). SSG, 119 kB, no sitemap

**A decisão que a faixa de categorias forçou**

- [x] **As categorias eram estado local do `/news`.** Uma faixa presente em todas as telas precisa levar a algum lugar, então elas viraram `/news?category=X` — URL compartilhável e indexável. O `/news` **lê** o parâmetro; **escrever** a URL a cada clique de filtro e de página continua sendo o "filter state" da Fase 4

**Revisão do próprio código — 4 defeitos que build, lint e tipos deixavam passar**

- [x] **A URL mudava e a lista não** — navegar de `?category=A` para `?category=B` é client-side na mesma rota: o componente não remonta e o inicializador do `useState` não roda de novo. O filtro ficava na categoria anterior e a URL passava a mentir. Teste de regressão escrito **antes** da correção, verificado falhando
- [x] **`id` fixo em componente renderizado duas vezes** — `masthead-search` aparece no masthead e dentro do menu; dois elementos com o mesmo `id` e dois `<label>` apontando para ele. Agora `useId()`
- [x] **Sessão duplicada no mobile** — `AuthButton` aparecia no masthead compacto e de novo dentro do menu aberto. Saiu do menu
- [x] **`<nav aria-label>` dizendo "Abrir menu"** e uma condicional de radius com os dois ramos iguais
- [x] **O `renderWithIntl` perdia o provider no `rerender`** — passava `<Provider>{ui}</Provider>` como JSX, então `rerender(ui)` renderizava sem contexto. Passou a usar a opção `wrapper` do RTL, e isso vale para toda a suíte

**Verificação**

- [x] **522 testes (516 → 522 depois das correções; 154 no web, 6 suites novas)** — `nav.test.ts`, `editorial-nav`, `mobile-nav`, `logo`, `masthead-search` e `news-page-client`
- [x] **Acessibilidade 100, zero auditorias reprovando** — Lighthouse local contra `/pt-BR/newsletter`, que exercita masthead, faixa de categorias, rodapé e o CTA
- [x] **Home continua em 157 kB** de First Load JS; typecheck 5/5, lint 5/5, 54 pares de contraste passando
- [x] **Aviso de fonte silenciado** — o `next/font` não tem Newsreader na base de métricas e imprimia `Failed to find font override values` a cada build sem gerar ajuste nenhum. Ficou uma stack de fallback serif explícita (§40.3 previu o risco de CLS) e `adjustFontFallback: false`

**As duas telas de texto que a tabela §4 atribui à Fase 2**

- [x] **`/[locale]/about`** — a ficha pedia "a medida editorial de 68ch e a tipografia serif". Passou para `container-editorial` + `max-w-prose` no corrido e para a escala nomeada (`text-h1`…`text-body-sm`) no lugar de `text-3xl`/`text-2xl`/`text-sm`. A medida vale para o corrido: a grade de etapas e os chips seguem na largura editorial, porque espremer três cartões em 620 px não melhora leitura
- [x] **`/[locale]/newsletter/unsubscribe`** — mesmo ritmo. Os dois estados diferem em ícone, cor e texto, não em estrutura, então viraram um objeto no lugar de dois blocos de JSX quase idênticos
- [x] **Acessibilidade 100 nas duas**, sem nenhuma auditoria reprovando

**Fechamento da fase**

- [x] **Lockup reavaliado (§40.3-B) — fica o tipográfico.** Desta vez a decisão saiu de medição, não de sequenciamento: o lockup foi medido em produção no tamanho em que aparece (Inter 20px, `/pt-BR` a 1440px) e dá **151,5 × 28 px = 5,41:1**, praticamente a proporção de 4:1–5:1 que o lockup desenhado perseguiria. A geometria que justificaria desenhá-lo já está lá, saindo da composição tipográfica. A medição também mostrou que a marca alinha à **caixa alta** (centro a 0,5 px) e não à **altura-x** (1,5 px), que era o alvo da §40.3-B — **não corrigido de propósito**: 1,5 px num tipo de 20 px, com a marca transbordando o texto 6 px acima e 7 abaixo, e o conserto seria um `translate-y` mágico, exatamente o que a fase passou inteira tirando do código. Registro completo em §40.3
- [x] **Baseline visual recapturada** — 42 capturas, 12 rotas, de produção às 23:05. Entrou `/pt-BR/newsletter` (3 imagens); as 37 restantes foram substituídas. O diretório é **reescrito a cada fase** em vez de acumular um por fase: a referência útil é sempre a da fase anterior, os estados antigos ficam no git, e cada conjunto pesa ~15 MB

### 16. V2.0 Fase 0.5 — Backend editorial ✅ Concluída em 2026-08-20

> Branch `feat/v2-editorial-api` (§29). **É o que desbloqueia a Fase 3**: ela abre com `HeroStory`/`DailyBrief`/`TrendingList`, que consomem estes endpoints. Contratos fechados na Fase 0 em `docs/v2/03-contratos-api.md`.

- [x] **Tipos editoriais** — `packages/types/src/editorial.ts` com `EditorialStory`, `DailyBriefing`, `HomeResponse`. `EditorialStory` é a notícia na perspectiva da **composição**, não da coleta; os três campos que não existem no banco (`readingTimeMinutes`, `isFeatured`, `isTrending`) são calculados ou posicionais, e nenhum exigiu migration
- [x] **`editorial.mapper.ts`** — `News` → `EditorialStory`, compartilhado pelos três serviços. **A ponte entre os dois enums `Category`** (Prisma e `packages/types`, idênticos em membros mas nominalmente distintos para o TypeScript) mora aqui, uma vez só, em vez de espalhar casts
- [x] **`GET /api/home`** — agregada, para a Home não fazer 6+ chamadas em sequência a partir de um Server Component. Hero é a mais recente **com imagem** (a §6.2 quer capa e ~30% do acervo vem de RSS sem imagem); briefing é `null` quando o pipeline do dia não rodou; categorias vazias são omitidas
- [x] **`GET /api/trending` (etapa 1)** — `recência + saves × 2`, com meia-vida de 12h. Documentado como etapa 1 em três lugares (serviço, `docs/api.md`, contratos): **o que ele devolve hoje é "recentes mais favoritadas"**, e um trending cujo critério não está escrito vira mito
- [x] **`GET /api/news/:id/related`** — mesma categoria em ±72h, com dois níveis de fallback. O terceiro nível existe para categoria pouco povoada nunca devolver lista vazia
- [x] **`Cache-Control` estreia na API** — o contrato registrava que **não havia precedente** e deixava a decisão para esta etapa. Ficou **header por rota** via `utils/cache.ts`, não hook global: um hook aplicaria política a `/api/favorites` e `/api/metrics/dashboard`, que devolvem dado por usuário — `s-maxage` num proxy compartilhado ali é vazamento entre sessões, não otimização
- [x] **54 testes novos (368 → 422)** em 5 suites: mapper, trending, related, home e as rotas

**Dois defeitos que a revisão do próprio código achou**

- [x] **A precedência esvaziava o trending.** A §3 manda "sem repetição entre blocos" com `hero` → `topStories` → `trending` → …; lida ao pé da letra, `topStories` leva as mais recentes, o trending ranqueia por recência, e o bloco voltava vazio. A leitura correta é que a precedência decide **quem fica com a notícia disputada** — o perdedor desce o próprio ranking até preencher. O `/api/home` passou a pedir 4× mais candidatos. Pego por teste antes de ir para produção
- [x] **O trending nunca alcançava a matéria antiga e favoritada.** Os candidatos vinham só das 200 mais recentes, mas um favorito vale 2,0 e a recência vale no máximo 1,0 — ou seja, o score existe justamente para promover a matéria que a recência não promove, e ela era cortada antes de ser pontuada. Na janela de 7 dias o efeito era gritante: recência de 0,00006, só os saves colocariam a matéria ali. Os candidatos passaram a vir de **dois lados** — as mais recentes e as mais favoritadas

**Fica para depois da Fase 8**

- [ ] **`GET /api/trending` etapa 2** — `+ clicks × 0,5 + shares × 3`, quando a camada de analytics da §27 existir

---

### 17. V2.0 Fase 3 — Home ✅ Concluída em 2026-08-21

> Branch `feat/v2-home` (§29). É a fase mais pesada da V2: dos sete blocos da §6.1 só o `newsletter-cta` já existia. A Home da V1 era um `ArticleCard` de altura fixa mais um grid de 12 cards idênticos — sem hierarquia, que é o diagnóstico da §2.2.

**Camada de dados**

- [x] **`getHome()` em `lib/api.ts`** — a Home passou a fazer **uma** chamada. Compor bloco a bloco a partir de um Server Component seriam 6+ requisições em sequência; a da V1 fazia 2 para montar bem menos página. `getTrending()` entrou junto (tipado, testado) para telas que mostrem o ranking isolado — a Home não o usa, porque `/api/home` já devolve o bloco com a precedência aplicada
- [x] **`lib/ads.ts`** — placements, formatos e a tabela de alturas da §9 dos slots, mais o `hasAdInventory()` que hoje devolve `false`

**Camada de cards (§11)**

- [x] **`story-card`, `story-card-horizontal`, `story-card-compact`** — vertical com imagem, miniatura + manchete, e só manchete. **São client components de propósito:** precisam de `useTranslations` para o rótulo da categoria, e um server component assíncrono não pode ser renderizado de dentro de um client component — o que quebraria o reuso na listagem CSR de `/news` na Fase 4. Continuam renderizando no servidor, porque a Home é SSG/ISR
- [x] **`story-image`** — o placeholder de marca num lugar só. ~30% do acervo vem de RSS sem imagem, e na V1 cada card reescrevia o mesmo IIFE com o mesmo gradiente
- [x] **`section-heading`** — filete + título + "ver tudo". Numa página sem sombra (§8 dos tokens) o filete é o que separa dois blocos; cinco seções desenhando cada uma a sua régua era o começo do problema de hierarquia

**Blocos da Home**

- [x] **`hero-story`** — imagem com `priority` (é o LCP; as outras 27 ficam `lazy`), manchete em `text-h1`, dek e metadata. **Uma âncora só** — o CTA "Ler a matéria" está dentro dela e não é um segundo tab stop
- [x] **`briefing-card`** — o "Newra Daily Brief" como peça editorial própria, não "um card colorido" (§6.3): superfície `surface-accent`, selo, contagem de fontes, tempo de leitura e a linha de transparência de IA da §8 como texto normal, não rodapé cinza
- [x] **`top-stories`, `trending-list`, `latest-stories`, `category-section`** — o numeral do ranking é `aria-hidden`: a posição já é semântica pelo `<ol>`, e ouvir "3" antes de cada manchete seria a mesma informação duas vezes
- [x] **`ad-slot`** — sem inventário **não renderiza nada**, nem caixa vazia nem a palavra "Publicidade" (§8 dos slots). Com inventário reserva a altura antes de o criativo chegar, e o leaderboard reserva 100px e não 90 porque abaixo de `md` ele vira mobile-banner — crescer depois seria o salto que o componente existe para impedir
- [x] **Layouts responsivos** — duas faixas de três colunas que colapsam; sem overflow horizontal em 375px, verificado no browser nos dois locales

**Decisões que valem registro**

- [x] **O `h1` da Home é `sr-only`.** Quem abre a página vê a manchete do dia, não a palavra "Home", mas quem navega por heading precisa de uma raiz de outline. **Não é o Lighthouse que pede isto**, ao contrário do que a primeira redação deste item dizia: o `heading-order` reprova salto de nível, não ausência de `h1`, e `page-has-heading-one` não existe no conjunto auditado — conferido no relatório de 21/08. A hierarquia ficou `h1` (oculto) → `h2` de hero e de seção → `h3` de card, conferida no DOM de produção
- [x] **Sem o indicador "Atualizado"** que a §6.2 previa como opcional — o `updatedAt` do contrato é o `@updatedAt` do Prisma e muda quando o pipeline reclassifica a categoria, não quando alguém revisa o texto
- [x] **Todo bloco se omite sozinho, e o wrapper também.** Um grid vazio tem altura zero mas ainda consome o `gap-section` do pai; sem o guard, acervo sem imagem abria um buraco sem explicação no meio da página
- [x] **`ArticleCard` removido** — era o hero da V1, ficou sem nenhum consumidor quando o `briefing-card` entrou
- [x] **Home caiu de 157 kB para 143 kB de First Load JS** — o grid da V1 arrastava `FavoriteButton` para dentro do bundle da Home, e com ele `next-auth/react` e o TanStack Query. Salvar matéria é da Fase 5/6 e não estava no checklist desta

**O defeito que a revisão achou — e que era da Fase 1**

- [x] **`cn` apagava a cor sempre que a classe de tamanho vinha junto.** O `tailwind-merge` resolve `text-<valor>` por heurística: `text-sm` ele conhece como tamanho, `text-red-500` como cor, e **qualquer outra coisa cai num grupo só**. Como a V2 nomeia a escala por papel (`text-meta`, `text-h3`), tamanho e cor viravam "conflito" e a última classe apagava a primeira. `ArticleMeta` vinha desde a Fase 1 renderizando a metadata em `--ink` cheio em vez de `--ink-muted` — passava no contraste (17:1), então o Lighthouse nunca reclamou; o que se perdia era a hierarquia, exatamente o problema que a §2.2 aponta na V1. Não aparece em build, lint nem tipos: a classe simplesmente não chega ao HTML. Corrigido em `lib/utils.ts` declarando a escala como `font-size` para o `tailwind-merge`, com `tests/lib/cn.test.ts` de guarda. Medido no browser antes e depois: `rgb(17,19,21)` → `rgb(105,113,120)`
- [x] **`leading-snug` sumiu dos títulos de card** como consequência correta — a escala nomeada carrega a própria entrelinha (1,3 e 1,35), e o `leading-*` brigava com o token

**Testes**

- [x] **49 testes novos (154 → 203 no web; 625 no total)** em 5 suites: `story-card`, `home-blocks`, `ad-slot`, `ads` e `cn`, mais os de `getHome`/`getTrending` em `api.test.ts`. Fixtures dos blocos em `tests/fixtures/editorial.ts` e um mock de `next/image` compartilhado em `tests/mocks/` — `fill` e `priority` são props do componente, não atributos de DOM, e repassá-las cruas fazia o React descartá-las, o que deixaria qualquer asserção sobre elas passando por engano
- [x] **4 pares novos no `check-contrast.mjs`** (58 no total, 0 reprovando) — a Fase 3 é a primeira a pôr texto de marca e metadata sobre `surface`, que é a superfície do card e não a da página

**Fechamento contra produção — 21/08**

- [x] **Lighthouse por rota** (§26) — [run 32477242736](https://github.com/tavinholoco/newra-news/actions/runs/32477242736). **Acessibilidade 100 nas cinco rotas, zero auditorias reprovando** — o alvo da fase. Atribuição honesta, porém: o `heading-order` que sobrava em `/news` e `/article` era o `h3` "NAVEGAÇÃO" do rodapé, que virou `h2` no commit `523ee90`, **da Fase 2**, uma hora depois da medição de 20/08. Esta é a primeira medição depois de aquilo chegar em produção — a Fase 3 não o corrigiu
- [x] **Recapturar a baseline visual** (§30) — 42 capturas, e foi a captura da home que tornou óbvio o hero sem clamp. Nenhum teste da suíte pergunta "que altura isto ficou"
- [x] **Contrato conferido em produção** — 36 matérias na resposta de `/api/home`, **36 distintas, zero repetidas**: a regra de "sem repetição entre blocos" da §3 vale no ar, não só no teste

**Dois defeitos que a medição de produção achou** (PR #105)

- [x] **O `dek` do hero não tinha clamp.** `dek` é a `description` da News, e boa parte dos feeds põe a matéria inteira ali — 1.876 caracteres no hero de produção, e o `latest` tem deks de 6.381. Todos os outros cards clampavam; o hero era o único que não, e renderizava 704px de texto corrido onde cabe um resumo de duas linhas. **É também a causa da queda de performance:** medido no browser, o parágrafo sem clamp ocupa 519.618 px² contra 350.815 px² da imagem do hero, ou seja, era **ele** o elemento de LCP (2,8–3,9s) — um bloco de texto que ninguém pré-carrega. Com o clamp o LCP passa a ser a imagem, que já tem `priority`/`fetchpriority=high`, e a página encolhe 612px
- [x] **O gate do Lighthouse nunca tinha rodado.** A execução de 21/08 **passou** com a home em 78 de performance, doze pontos abaixo do piso de 90 do `.lighthouserc.json`. A action só executa `lhci assert` quando recebe `configPath` ou `budgetPath` — ela lê o rc para as URLs do collect de qualquer jeito, que é exatamente por que ninguém notou. O log tem "Collecting" e "Uploading" e nenhum "Asserting". O cabeçalho do workflow prometia esse gate desde o dia em que foi escrito

**Performance da home: 97 → ~90, e o número publicado enganava**

As três execuções de `/pt-BR` deram 78 · 86 · 94, e `/en` — a mesma página — deu 85 · 94 · 95. O resumo do workflow estampou **78** porque publica a "execução representativa", que o lhci escolhe pela mediana de FCP e interactive, **não do score de performance**. Somando as seis amostras da mesma página, a mediana real é ~90, contra 97 da V1 (§3.1 do diagnóstico). O clamp do hero ataca a causa; remedir depois do deploy do PR #105.

**Achados do pipeline que a Home expôs — corrigidos em 21/08**

- [x] **Classificação de categoria errada, na primeira dobra.** Produção mostrava crime sob `TECHNOLOGY`, acidente de trânsito sob `ECONOMY` e violência doméstica sob `SPORTS`. É o `category-classifier.service.ts`, não a Fase 3 — mas a Home passou a **agrupar por categoria**, e o grid indiferenciado da V1 escondia isso.

  **O mecanismo:** o score somava toda ocorrência de toda palavra-chave, título com peso 2 e descrição com peso 1, sem piso nenhum. Como a descrição é o corpo da matéria — até 14.429 caracteres no acervo —, uma palavra ambiente citada de passagem decidia a categoria sozinha. Medido contra as 36 matérias da Home de produção: **toda** classificação errada tinha pontuação zero no título e vinha de uma ou duas palavras soltas no corpo; **toda** classificação certa tinha o título pontuando.

  Os piores casos eram palavras que dizem *como* a matéria foi apurada, não do que ela trata: `redes sociais` sozinha classificou 5 matérias policiais como Tecnologia; `programacao` (grade de atrações, não código) deu 7 e 8 pontos a duas agendas culturais; `fundo` casou com "poço sem fundo"; `empresa` com "a empresa de ônibus informou"; `clube` com "clube de tiro"; e o regex de palavra inteira para `ia` casa com o imperfeito de "ir".

  **A correção tem três partes:** (a) ocorrência da mesma palavra conta até um teto de 2, então repetir "redes sociais" nove vezes não decide nada; (b) a descrição só classifica sozinha com **3 palavras distintas** — o que preserva a agenda cultural com música/show/festival/banda e derruba a matéria policial que cita "empresa" uma vez; (c) as palavras ambiente saíram das listas, e entrou vocabulário de negócios que faltava (`credores`, `dividendos`, `acionistas`, `recuperacao judicial`), sem o qual matéria real de empresa passou a cair em WORLD. Um quarto ajuste veio da revisão: **empate entre evidência de título e evidência de corpo não é empate** — sem isso "Justiça concede habeas corpus a influenciador" empatava 5 a 5 e a ordem de prioridade entregava a matéria para Política.

  **Resultado nas 29 matérias do feed genérico: 16 mudaram de categoria, todas para melhor** — 14 matérias de polícia, trânsito e obituário foram para `WORLD`, uma pauta de moda saiu de Tecnologia para Entretenimento, e uma de política externa foi para `WORLD`. As 13 restantes já estavam certas e continuaram.

  **Sobre acrescentar `CRIME`/`GENERAL` ao enum: fica de fora, por ora.** Não é o que corrige o erro — o mecanismo é —, custa migration mais rótulos nos dois JSONs, schemas Zod e a faixa de categorias; e só depois desta correção dá para *medir* que fatia do acervo realmente cai em `WORLD` e decidir com dado. `WORLD` já é o balde genérico e é onde esse gênero deve ficar até lá
- [x] **`description` do feed vinha suja** — o `dek` do hero em produção começava repetindo o `title`, seguido do crédito da foto ("Divulgação/Polícia Civil do Maranhão"), e só então o corpo; um título começava com quebra de linha literal. `providers/news/feed-text.ts` apara o título e remove a linha duplicada e a de crédito na ingestão, que é o único lugar onde se conserta uma vez. O casamento de crédito é conservador de propósito — curta **e** sem pontuação final **e** (com barra ou palavra de crédito) —, porque só "curta e sem ponto" comeria a abertura legítima de uma matéria. O classificador também passou a ler o texto limpo: antes recebia `item.title` cru, com entidade e quebra de linha, enquanto o título gravado era o decodificado

---

### 18. Pendências antes de abrir a Fase 4 ✅ fechadas em 2026-08-21

> Saiu da medição da Fase 3 contra produção. Três frentes, e só **uma** delas é
> bloqueio de verdade — as outras duas são dívida que fica cara se ficar.

**18.1 — O classificador promovia demais** ✅

O conserto de 21/08 tirou o vocabulário ambiente e acabou com a matéria policial
dentro de "Tecnologia". Mas ele destravou o problema simétrico: agora que a
ingestão classifica texto **limpo** (antes classificava com entidades, e era
cega a toda palavra acentuada), o piso de 3 palavras distintas fica frouxo para
um corpo de milhares de caracteres.

Medido no acervo: **remover** rótulo acerta sempre (320 demoções, amostra 20/20),
**atribuir** rótulo erra perto de metade (1.240 promoções — "Carnaval 2027" →
Política, "Festival da Juventude oferece 118 vagas de estágio" → Entretenimento).

É bloqueio porque a Fase 4 **é** a navegação por categoria: `category-nav`,
filtro por categoria na URL, estado vazio por categoria. Polir essa tela sobre
categoria não confiável é construir sobre areia — e cada dia de pipeline grava
mais linhas com a fraqueza.

**Dez regras candidatas medidas** contra as 3.688 linhas do acervo, com um
gabarito de 24 decisões conferidas à mão:

| regra | acerto |
|---|---|
| corpo inteiro, piso 3 (a anterior) | 54% |
| lide de 600 ou 800 caracteres, piso 3 | 63% |
| **corpo inteiro, piso 5** (a que subiu) | **67%** |
| lide de 600, piso 5 | 58% |
| só o título classifica | 54% |

- [x] **A hipótese do lide perdeu.** Cortar o texto tira tanto sinal bom quanto
      ruim; o ganho veio de exigir mais evidência, não de ler menos. A
      maquinaria do lide não ficou no código — não se guarda o que a medição
      rejeitou
- [x] Piso subiu de 3 para 5 palavras distintas
- [ ] **67% é o teto do método.** Dez regras, intervalo de 54% a 67%: não é
      falta de ajuste, é o limite de casar palavra-chave em corpo de notícia.
      Passar disso pede **classificação por IA** — o pipeline já fala com Gemini
      e Groq. Fica como trabalho próprio, e é o que destravaria
      `categoryMode: 'all'`

> **Correção à avaliação anterior: isto não bloqueia a Fase 4.** A Fase 4 é
> trabalho de interface sobre um campo de categoria que existe e é estável —
> `category-nav`, filtro na URL, paginação, estado vazio. A qualidade da
> classificação é preocupação de produto em paralelo, não dependência de UI. O
> bloqueio de verdade era a ingestão estar **piorando** a cada dia, e isso o
> piso de 5 resolveu.

**18.2 — Medição da Fase 3 fechada** ✅

O clamp do dek do hero está em produção desde 21/08, mas ninguém remediu depois.

- [x] **Lighthouse por rota** ([run 32492043154](https://github.com/tavinholoco/newra-news/actions/runs/32492043154)) — **a Home foi de 78 para 95** de performance. O clamp do dek fez o que se esperava: o elemento de LCP saiu do parágrafo e virou a imagem do hero, que já tinha `fetchpriority=high`

| Rota | Perf | Acess. | BP | SEO |
|---|---|---|---|---|
| `/pt-BR` | **95** (era 78) | 100 | 100 | 100 |
| `/pt-BR/news` | 93 | 100 | 100 | 100 |
| `/pt-BR/article` | 96 | 100 | 100 | 100 |
| `/pt-BR/about` | 97 | 100 | 100 | 100 |
| `/en` | 95 | 100 | 100 | 100 |

- [x] **O gate rodou de verdade** — o log traz `Asserting · Checking assertions against 5 URL(s), 15 total run(s)`, o que nenhuma execução anterior tinha. Passou nas cinco rotas, então a execução de segunda não vai vermelha
- [x] **Baseline visual recapturada** — 42 imagens de 21/08. E foi ela que achou o último defeito da Fase 3: seção de categoria com **uma matéria só** deixava metade da faixa em branco, porque a grade de duas colunas era incondicional. Corrigido, com teste de regressão

**18.3 — Backfill virou etapa do pipeline** ✅ — o desenho mudou

O plano anterior era rodar o job manualmente. **Isso estava errado como
desenho**, e a crítica veio do usuário: um job atrás de segredo, que alguém
precisa lembrar de disparar, não é resposta para "dado gravado diverge das
regras atuais" — na próxima mudança de regra o problema volta igual.

- [x] **A renormalização virou a etapa 8.5 do pipeline diário.** Qualquer
      correção de regra alcança o acervo inteiro na execução seguinte, sem
      ninguém disparar nada e sem segredo na mão de alguém
- [x] Roda **depois do cleanup** de propósito — renormalizar linha que a etapa 8
      acabou de apagar é trabalho jogado fora
- [x] Não-crítica, como a newsletter e o cleanup: falha vira WARN e o pipeline
      completa. Fica em `clear-only`, o subconjunto seguro
- [x] Idempotente: em regime, varre e não escreve nada
- [x] O endpoint continua existindo, com o papel corrigido na documentação —
      serve para **inspecionar** (`dryRun` devolve o relatório sem gravar) e
      para caso pontual, não é o mecanismo

**O `JOB_SECRET` deixou de ser passo do plano.** Não havia nada que ele
resolvesse que a etapa 8.5 não resolva melhor, e a medição que motivou tudo saiu
do `/api/news` público, sem segredo nenhum.

---

### 19. V2.0 Fase 4 — News / Category ✅ Concluída em 2026-08-21

> Branch `feat/v2-news-category`. A `/news` deixa de ser uma grade uniforme de
> cards e vira o **acervo**: título e descrição por categoria, `category-nav`
> com contagem, filtros de fonte, período e ordem, hero, lista editorial e
> paginação numerada. Checklist da §28 fechado.

```text
[x] category landing   (título + descrição curta por categoria — §7)
[x] search UI          (URL, histórico local, vazio útil, destaque do termo)
[x] filter state       (a URL passa a ser escrita, não só lida)
[x] pagination         (numerada, na URL)
[x] empty states       (três, e cada um com a saída que cabe)
[x] skeletons          (com a forma da tela que antecedem)
```

**A ficha da tela pedia uma coisa que o §28 não deixa explícita: contagem.** O
`category-nav` mostra quantas matérias cada categoria tem, e nada expunha isso —
o frontend teria de disparar oito requisições para desenhar oito pílulas. Daí
`GET /api/news/facets`, **aditivo**: o contrato do `GET /api/news` que a admin e
os favoritos consomem não mudou de forma. De quebra, ele entrega a lista de
fontes que o filtro da §7 pede, sem uma constante que envelhece quando o
pipeline troca de feed.

**Cada faceta ignora a própria dimensão.** Com Esportes selecionado, as outras
sete continuam reportando os seus números — é justamente a informação que faz
alguém trocar de categoria. Foi a regra que o `buildNewsWhere` compartilhado
existe para garantir: contagem e lista saem do mesmo predicado, menos a dimensão
contada.

**O `GET /api/news` ganhou o resto dos filtros da §7** — `source`, `sort`
(`recent`/`oldest`) e o período por `from`/`to`. O `date` de dia exato continua
valendo; quando os dois chegam, o período ganha, porque é o controle que o
leitor acabou de mexer e `date` costuma ser sobra de URL anterior.

**O estado saiu do componente e foi para a URL.** Até a Fase 3 havia três
`useState` ressincronizados por efeito: a URL era **entrada**, e clicar num
filtro a deixava mentindo. Agora `useNewsFilters` lê e escreve, e não há segunda
cópia para divergir. Escolha (categoria, fonte, período, ordem, página) escreve
com `push`, para o botão Voltar funcionar; a busca, que é debounced, escreve com
`replace` — senão "copa do mundo" deixaria quatro entradas de histórico.

**Período viaja como rótulo (`?period=7d`), não como data.** `?from=2026-08-14`
deixa de significar "os últimos sete dias" amanhã. A data é derivada na hora da
consulta e **ancorada na meia-noite UTC**: ancorada no instante, o `from` mudaria
a cada milissegundo, e ele entra na chave de cache do TanStack Query e na URL da
API — cada render viraria uma consulta nova e o CDN nunca acertaria.

**Nada aqui desenha um card.** A lista compõe `hero-story` e
`story-card-horizontal`, os mesmos da Home — era esse o ponto de eles terem
nascido client components na Fase 3. Ganharam duas props opcionais: o termo a
destacar e um slot de ação, que é como a listagem **manteve o botão de
favoritar** que a V1 tinha sem aninhar `<button>` dentro da âncora do card.
`news-grid` e `news-filters` saíram; `news-card` fica só para os favoritos, que
são da Fase 6.

**A hierarquia de heading é a correção obrigatória da ficha da tela.** O grid
antigo emitia `h3` sem `h2` antes (`heading-order` reprovado, §3.3 do
diagnóstico). Agora `h1` é o título da página, `h2` o hero e o "Últimas", `h3` os
cards — com teste que percorre os headings e falha em qualquer salto de nível.

**O estado vazio diz qual das três razões vale.** Busca sem resultado cita o
termo que falhou; combinação de filtros que não fecha diz que é a combinação;
acervo vazio diz que a coleta ainda não rodou — e **não** oferece "limpar
filtros", que mandaria o leitor limpar o que já está limpo. O terceiro é o que
costuma faltar.

**O histórico de busca é `localStorage`, não conta.** A `/news` é pública e não
exige sessão; o que alguém procurou não vira registro no projeto. Toda leitura é
defensiva — `localStorage` lança em modo privativo de alguns navegadores e o
conteúdo é editável à mão. Histórico corrompido volta vazio e nunca derruba a
busca.

**`<select>` nativo para fonte, período e ordem.** Teclado, leitor de tela e o
seletor do sistema no mobile vêm corretos de graça; um popover próprio seria
reimplementar o que o navegador faz, e a §15 cobra exatamente esse
comportamento. A coerência visual vem dos tokens de borda, superfície e raio.

#### O que a revisão da própria fase encontrou

Quatro defeitos, todos achados depois de o código estar escrito — três contra o
app rodando, um pelo teste.

- **A pílula "Todas" prometia um número que o clique não entregava.** Ela
  mostrava `facets.total`, que já aplica o filtro de categoria: com Mundo
  selecionado lia **594** e depois abria **2.373**. Cada pílula promete o que o
  próprio clique devolve, então ela passou a somar as facetas de categoria — que
  são as contagens com a categoria suspensa.
- **`facets.total` saiu do contrato.** O `meta.total` da listagem é o mesmo
  número, vindo da mesma consulta que trouxe as matérias visíveis. Dois totais
  por caminhos diferentes discordam enquanto um dos dois está no ar. Tirar
  também tirou uma consulta `count` por requisição.
- **A linha de contagem anunciava "Nenhuma notícia encontrada" durante o
  carregamento.** Sem resposta ainda, `meta.total` é zero — e a frase aparecia
  logo acima do esqueleto. Agora ela só entra quando há resposta.
- **A paginação cortava uma faixa de cinco páginas com reticências.** Foi o
  teste que pegou: `paginationRange(1, 5)` devolvia `[1, 2, …, 5]`. Abaixo de
  oito páginas a faixa inteira cabe, e cortar é esconder o que já era visível.

Uma prop que ninguém passa também saiu: `StoryCard` tinha ganhado `highlight`,
mas o hero do acervo é `HeroStory` e a lista é de cards horizontais.

#### Verificação

- **Contra o app rodando** (API + web local, 2.373 notícias no acervo): URL
  escrita e lida nas seis dimensões; `h1` e descrição trocando com a categoria;
  facetas corretas sob filtro combinado (`?category=SPORTS&source=ESPN Brasil`
  zera as outras sete categorias, porque a ESPN só publica esporte); destaque do
  termo com `<mark>`; estado vazio de busca citando o termo; sem erro no
  console; sem overflow horizontal a 375px.
- **`/news` continua SSG** (`●` no relatório de build) — o Suspense repete o
  cabeçalho no fallback, então o HTML pré-renderizado sai com um `h1` de
  verdade, e não com um retângulo cinza.
- **783 testes verdes** (497 API em 40 suites + 286 web em 35). `pnpm lint`,
  `pnpm typecheck` e `pnpm build` limpos; `contrast:check` em 60 pares, zero
  reprovando — o par novo é o texto principal sobre `surface-accent`, que é o
  `<mark>` do destaque (17,25:1 no claro, 15,50:1 no escuro).

#### Fechamento contra produção (21/08, depois do merge do PR #110)

**Lighthouse por rota** ([run 32525537279](https://github.com/tavinholoco/newra-news/actions/runs/32525537279)) — disparado por `workflow_dispatch`, não pela agenda de segunda:

| Rota | Perf | Acess. | BP | SEO |
|---|---|---|---|---|
| `/pt-BR` | 95 | 100 | 100 | 100 |
| `/pt-BR/news` | **97** (era 93) | **100** | 100 | 100 |
| `/pt-BR/article` | 96 | 100 | 100 | 100 |
| `/pt-BR/about` | 97 | 100 | 100 | 100 |
| `/en` | 94 | 100 | 100 | 100 |

A `/news` reescrita **subiu** de 93 para 97 e manteve acessibilidade 100 — a
hierarquia `h1 → h2 → h3` segurou o `heading-order`. O gate rodou (`Asserting`)
e passou nas cinco.

**Baseline visual recapturada** — 42 imagens, mesmas 12 rotas e 3 larguras, de
produção. E ela achou um defeito que o Lighthouse não veria.

##### O defeito que a baseline encontrou

Nas três larguras da `/news`, as oito pílulas de categoria apareceram com **0**
ao lado do nome, logo acima de "5.783 notícias". A página pontuou 97 assim —
zero é tão rápido de renderizar quanto qualquer número, então nenhuma métrica
sintética reclamaria.

A cadeia:

1. O merge dispara os dois deploys ao mesmo tempo. O build da Vercel correu
   **antes** de o Render subir `/api/news/facets`, então o prefetch tomou 404.
2. O `.catch(() => ({ categories: [], sources: [] }))` da página transformou a
   falha num **resultado vazio** — e resultado vazio é uma afirmação: "o acervo
   tem zero matérias em cada categoria".
3. Essa afirmação foi ao ar como `initialData` de uma query com `staleTime` de 5
   minutos. O TanStack Query a considerou fresca e **nunca buscou de novo** —
   para todo visitante, em toda visita, porque a página é estática e cada mount
   recebe o mesmo `initialData`.

O conserto é `prefetch` em `lib/api.ts`: falha vira `undefined`, que significa
"não medido" e a tela já sabe desenhar (chip sem número, esqueleto na lista).
**A `/article` tinha exatamente o mesmo padrão** e teria mostrado "nenhum
artigo" num acervo de 89 — corrigida junto, embora não seja da Fase 4.

> A lição não é sobre o race de deploy, que vai acontecer de novo. É que
> `catch` com valor de fallback **mente sobre a diferença entre "vazio" e "não
> deu"** — e um `staleTime` transforma a mentira em permanente. Onde o valor só
> é renderizado no servidor, sem query atrás, `.catch(() => null)` continua
> certo: ali `null` já significa ausência.

As cinco `news--*` foram recapturadas depois do deploy do conserto, e agora as
contagens somam o total: 639 + 248 + 838 + 331 + 243 + 119 + 3.106 + 259 =
5.783. O seletor de **Fonte**, que a lista vazia estava escondendo, também
apareceu.

#### O que **não** entrou

- **"Somente salvos" da §7.** Filtrar a listagem por favoritos exige juntar
  `Favorite` e `News` na consulta do acervo e uma resposta por usuário — que não
  pode ser cacheada no CDN como o resto da rota é. É trabalho da **Fase 6**, com
  o resto do ecossistema de conta.
- **Autocomplete da busca**, que a própria §7 marca como futuro.

---

### 20. Pré-requisitos da Fase 5 ✅ Concluídos em 2026-08-21

> Mesma forma que a Fase 0.5 teve para a Fase 3: backend pequeno que precisa
> entrar **antes**, não trabalho concorrente. A Fase 5 é a tela de artigo (§8 e
> §9), e três dos sete itens do checklist dependem de dado que não estava
> chegando.

**20.1 — O artigo era buscado com auditoria e servido sem ela** ✅

O `article.service` lia os campos de auditoria e a lista de fontes desde a Fase
0.5 (`include: withSources`). Mas `articleItemSchema` continuava sendo o da V1, e
o `fastify-type-provider-zod` **serializa pelo schema**: `generatedAt`,
`promptVersion`, `modelVersion`, `status` e as ~15 fontes iam do banco direto
para o lixo na saída.

Três itens do checklist da Fase 5 dependiam disso: `source list`, `AI
disclosure` e parte do `article hero`. O tipo `ArticleWithSources` já existia em
`packages/types` desde a Fase 0.5 e **não era usado por ninguém** — foi escrito
justamente para isto.

- [x] Campos de auditoria no `articleItemSchema` (listagem inclusive: são
      escalares baratos, já carregados, e o tipo compartilhado `Article` os
      declara como obrigatórios — sem eles o tipo mentia)
- [x] `articleWithSourcesSchema` nos dois endpoints de detalhe (`/:date` e
      `/latest`); a listagem paginada **não** ganha `sources`, que seriam ~150
      objetos por página sem nada os exibindo
- [x] `serializeArticle` em arquivo próprio — as três rotas precisam dela, e uma
      importar da outra acoplaria módulos de rota sem relação hierárquica
- [x] `getArticleByDate`/`getLatestArticle` do web tipados como
      `ArticleWithSources`
- [x] 5 testes novos: os quatro campos no `/:date`, a ordem das fontes, os
      mesmos no `/latest`, o artigo legado com os três nulos, e a listagem
      **sem** `sources`

> **A documentação estava certa; o código é que ficou para trás.** O
> `docs/api.md` descrevia `{ ...article, "sources": [...] }` e a tabela dos
> quatro campos desde 20/08 — então nada denunciava a divergência, e ela passou
> despercebida por um dia. A lição é sobre onde a verdade mora: com schema de
> resposta declarado, **o schema é o contrato**, não o `select` do serviço.

**Verificação.** O banco local só tem artigos anteriores à migration, então
todos os campos vêm nulos e `sources` vazio — que é exatamente o caso legado
coberto por teste. Que o pipeline preenche de verdade está confirmado pelo
`GET /api/home` de **produção**, que expõe o mesmo dado como `DailyBriefing`:
briefing de 21/08 com `generatedAt: 2026-08-21T11:00:10.888Z` e **15 fontes**.
`promptVersion` e `modelVersion` são gravados no mesmo objeto `auditFields` que
`generatedAt`, então preenchem juntos.

**20.2 — `/news/[id]` precisa de dono** ✅ resolvida na Fase 5 — é dela

A ficha da tela em `docs/v2/02-sitemap-telas.md` a marca como **Fase 4**; o §28
põe os componentes dela (`article hero`, `source list`, `related stories`,
`share/save`, `newsletter CTA`) na **Fase 5**. A Fase 4 seguiu o §28, então a
tela continua com o visual da V1 — `text-sm`, `text-6xl`, `mb-8`, fora da escala
nomeada e do ritmo dos tokens — e o `GET /api/news/:id/related`, entregue na
Fase 0.5, **nunca foi consumido**.

Recomendação, aceita: tratar como Fase 5. Os cinco itens mapeiam nela um a um, e
separar as duas telas de artigo em fases diferentes duplicaria `source-list` e
`related-stories`. A ficha da tela foi corrigida, e o `related` ganhou o primeiro
consumidor. Ver **item 21**.

**20.3 — O que a Fase 5 não terá** 📋

- **"Salvar" no briefing.** `Favorite` referencia `newsId`; um `Article` não
  pode ser favoritado hoje. O `share` da §8 é novo e independe disso; o `save`
  vale só em `/news/[id]`, onde já funciona.
- **"Horário da coleta"** que a §8 lista junto do horário de geração: não há
  coluna para ele. O mais próximo é o `createdAt` do artigo, que é quando a
  linha foi escrita — a poucos segundos da geração, e portanto redundante com
  `generatedAt`. Melhor omitir do que rotular um número como coisa que ele não
  é, como já foi decidido para o indicador "Atualizado" da Home.

---

### 21. V2.0 Fase 5 — Article ✅ Concluída em 2026-08-21

> Branch `feat/v2-article`. **Três telas, não uma:** `/news/[id]` (notícia
> coletada), `/article/[date]` (briefing de IA) e `/article` (histórico).
> Checklist da §28 fechado.

```text
[x] article hero        (casca com encaixes: as duas telas, uma composição)
[x] body typography     (medida de leitura; `###` da IA vira `h2`)
[x] source list         (só no briefing — leva à fonte, não a /news/[id])
[x] AI disclosure       (só no briefing — a notícia não é gerada por IA)
[x] share/save          (share nas duas; save só onde `Favorite` alcança)
[x] related stories     (só na notícia — o briefing já lista as suas fontes)
[x] newsletter CTA      (fim das duas telas)
[x] /article no ritmo dos tokens   (agrupado por mês, o do dia marcado)
```

**`/news/[id]` era da Fase 5, e a ficha dizia 4.** A decisão ficou registrada
como pendente no item 20.2 e foi resolvida aqui: os cinco itens do checklist
mapeiam nela um a um, e separar as duas telas de artigo em fases diferentes
duplicaria `source-list` e `related-stories`. A ficha foi corrigida. Efeito
colateral: o `GET /api/news/:id/related`, entregue na Fase 0.5, **ganhou seu
primeiro consumidor** depois de um dia sem nenhum.

#### As três decisões que mudaram o que se construiu

**A transparência de IA é só do briefing.** `/news/[id]` é matéria escrita por
uma redação e coletada por RSS. Carimbá-la como produzida por IA mentiria na
direção que mais custa a um produto jornalístico — é justamente a confiança que
a §8 quer construir. O que aquela tela declara é a outra coisa: que o texto e a
apuração são do veículo, e que o Newra News coletou e organizou.

**A "leia também" do briefing são as próprias fontes.** Ele já lista as quinze
matérias que o originaram; uma segunda lista de relacionadas seria a mesma
informação duas vezes na mesma tela. `related-stories` ficou em `/news/[id]`.

**Nada de renderizador de Markdown.** O corpo de produção foi medido antes de
decidir: 7.604 caracteres, cinco subtítulos, **todos `###`**, zero negrito, zero
listas. `react-markdown` seriam ~40 kB no bundle para reconhecer sintaxe que o
modelo não produz. `parseArticleBody` faz o que o texto real pede, com o
comentário dizendo em que condição a decisão se revê — nova medição, não
precaução.

#### O nível do heading é da página, não do texto

A IA escreve `###`, mas o `h1` é o título do artigo, então o subtítulo é `h2`.
Emitir `h3` abriria salto de nível — o mesmo defeito que reprovou `heading-order`
em `/news` e `/article` na Fase 1. Há teste que falha se o `ArticleBody` voltar
a emitir `h3`.

#### `source-list` leva à fonte, nunca a `/news/[id]`

Duas razões, e a segunda é decisiva: a §8 pede explicitamente que o leitor
alcance a matéria original, e **`newsId` é ponteiro fraco** — o cleanup apaga
`News` aos 30 dias e o briefing vive 90, então em dois terços dos artigos
retidos o link interno daria 404, vindo justamente da seção cuja função é
sustentar confiança.

#### A `pagination` saiu de `news/` para `editorial/`

Ela nunca soube nada sobre notícia, e o histórico estava prestes a ganhar uma
cópia — que divergiria na primeira correção de acessibilidade. Agora recebe o
nome da região por prop, porque quem sabe do que é a lista é a tela. Os dois
botões "Anterior/Próxima" do histórico sumiram junto.

#### O que a revisão da própria fase encontrou

**O link "pular para o conteúdo" não existia.** A string `shell.skipToContent`
está no repositório desde a Fase 2 e **nada a renderizava** — apareceu na
varredura por chaves órfãs. Não havia bypass block nenhum (WCAG 2.4.1), e o
shell tem três linhas mais a faixa de assuntos: cerca de doze paradas de
tabulação antes do conteúdo, em toda página. Agora existe.

Ele se desloca por `top` negativo, e não pelo par usual `sr-only` /
`focus:not-sr-only`: aquele par põe duas utilities de **mesma especificidade**
disputando `position`, `width` e `height`, e quem vence depende da ordem no CSS
gerado. Com `top`, `.focus\:top-4:focus` é classe + pseudo-classe (0,2,0) contra
`.-top-24` (0,1,0) — o foco vence por especificidade, que ordem nenhuma desfaz.

> **Uma medição minha estava errada, e vale registrar.** Cheguei a concluir que
> o `focus:not-sr-only` "não funcionava" porque o link media 1px com foco. O
> `document.hasFocus()` do painel era `false` — sem o documento focado, `:focus`
> não casa com nada, e a medição não dizia o que eu li nela. A regra de CSS
> estava correta o tempo todo. A escolha por `top` continua sendo a certa, mas
> pelo argumento de especificidade, não por aquela medição.

**Sete chaves de mensagem que ninguém lê** — quatro nascidas na Fase 4
(`news.highlightLabel`, `news.clearSearchTerm`, `common.resultsFor`,
`pagination.ellipsis`) e três órfãs desta (`article.readFull`,
`news.originalSource`, `common.pageXOfY`), mais `newsletter.sampleTitle`.
Removidas, e agora há teste que falha na próxima. Namespaces resolvidos
dinamicamente (`categories`, `categoryDescriptions`, `newsPeriod`, `newsSort`)
ficam de fora, e `metadata` também — os filhos dele são namespaces, não chaves.

**"Gerado em" mostrava só a data**, que é a mesma data do briefing e portanto não
dizia nada. A §8 pede o **horário** da geração. `formatDateTime` existe para
isso, separado de `formatDate`, onde a hora seria ruído.

#### Verificação

- **Contra o app rodando** (API + web local): hierarquia `h1 → h2 → h3` limpa
  nas três telas; 12 fontes numeradas de 1 com `position` 0-based; os quatro
  campos de auditoria renderizando (`gemini-2.5-flash`, `v1-ebb73b75`, "21 de
  ago. de 2026, 08:00", "12 fontes"); declaração de IA **antes** da lista;
  4 relacionadas em `/news/[id]` e nenhuma declaração de IA ali; histórico
  agrupado em "agosto de 2026" com o selo "Hoje" numa única linha; sem erro no
  console; sem overflow horizontal a 375px; medida de leitura em 689px.
- O banco local só tinha briefings anteriores à migration, então a auditoria foi
  semeada localmente para conseguir ver o caminho completo. O caminho degradado
  (tudo nulo) é o que o banco tinha e está coberto por teste.
- **820 testes verdes** (502 API em 40 suites + 318 web em 38). `pnpm lint`,
  `pnpm turbo typecheck` e `pnpm build` limpos; `contrast:check` em 60 pares,
  zero reprovando.

#### Fechamento contra produção (21/08, depois do merge do PR #113)

**Lighthouse por rota** ([run 32538891625](https://github.com/tavinholoco/newra-news/actions/runs/32538891625)):

| Rota | Perf | Acess. | BP | SEO |
|---|---|---|---|---|
| `/pt-BR` | 93 | 100 | 100 | 100 |
| `/pt-BR/news` | 95 | 100 | 100 | 100 |
| `/pt-BR/article` | 96 | 100 | **96** | 100 |
| `/pt-BR/about` | 97 | 100 | 100 | 100 |
| `/en` | 94 | 100 | 100 | 100 |

**Acessibilidade 100 nas cinco** — o skip link e a hierarquia de heading
seguraram. O gate passou (piso 90). Mas `/article` **perdeu 4 pontos de
best-practices**, e a baseline recapturada achou um segundo defeito. Os dois
são desta fase.

##### O relógio dentro do render derrubou a hidratação

O relatório aponta `errors-in-console` com dois erros React: **#418** (hydration
failed) e **#422** (erro ao hidratar Suspense). Só em `/article`, nas três
execuções; as outras quatro rotas, zero.

O `ArticleGrid` lia `new Date()` durante o render para decidir o selo "Hoje" — e
a página é **estática**. O HTML guarda o dia do *build* e o cliente compara com o
dia de *agora*. O build correu às 23:5x UTC e a medição às 00:04: o dia virou no
meio, o selo existiu de um lado só, e o React derrubou a hidratação da árvore.

Não é acaso de horário — é garantido acontecer toda meia-noite UTC. O relógio
saiu para um efeito: os dois lados começam sem selo e ele entra depois. Há teste
com `renderToString` que falha se o selo voltar a alcançar o render do servidor,
e ele foi conferido contra a versão defeituosa antes de entrar.

##### O briefing imprimia o parágrafo de abertura duas vezes

A captura mostrou o dek e o primeiro parágrafo do corpo **idênticos**, um embaixo
do outro. `summary` não é um resumo escrito à parte: o `parseMarkdownResponse` o
define como a primeira linha não-vazia do conteúdo, então dek e lide são o mesmo
texto **por construção** — verdade nos seis artigos que a API devolve, e em 1 de
8 notícias de RSS.

O conserto ficou na apresentação e não na ingestão porque alcança **o acervo
inteiro**: corrigir o parser só arrumaria os briefings seguintes, e os 90 dias
retidos continuariam repetindo.

**Baseline recapturada** — 42 imagens, e só **onze** diferem: as das três telas
reconstruídas. As outras 31 são byte a byte idênticas. As imagens de
`article-detail` são o registro do estado **com** a duplicação; recapturar essas
depois que o conserto subir.

#### O que **não** entrou

- **"Salvar" no briefing.** `Favorite` referencia `newsId`; um `Article` não pode
  ser favoritado. É Fase 6, com o resto do ecossistema de conta.
- **"Horário da coleta"** que a §8 lista ao lado do de geração: não há coluna, e
  o mais próximo (`createdAt` do artigo) fica a segundos da geração — redundante
  com `generatedAt`. Melhor omitir do que rotular um número como coisa que ele
  não é, pelo mesmo critério que barrou o indicador "Atualizado" na Home.
- **Página na URL em `/article`.** A ficha escopa a tela a ritmo visual, e ler a
  query string exigiria uma fronteira de Suspense numa página que não precisa de
  nenhuma. Diverge de `/news`, que é compartilhável por contrato — dívida
  consciente, anotada no componente.
- **Recapturar `article-detail--*`** depois que o conserto da duplicação subir;
  o resto do conjunto está correto.

---

### 22. Pendências e pré-requisitos da Fase 6 📋 levantados em 2026-08-21

> A Fase 6 é o **ecossistema de conta**: `favorites`, `profile`, `preferences` e
> `newsletter settings` (§28; a visão em §19, "Seu Newra"). Ao contrário da Fase
> 5, ela **muda o banco** — e é isso que precisa ser decidido antes de a
> primeira tela ser escrita.

**22.1 — `Favorite` só alcança notícia** 🔴 é o bloqueio real

```prisma
model Favorite {
  userId String
  newsId String   // e nada mais
  @@unique([userId, newsId])
}
```

Duas coisas já registradas como fora de alcance esperam por isto:

- **"Salvar" no briefing** (Fase 5) — `/article/[date]` tem `share` e não tem
  `save`, porque não há como favoritar um `Article`;
- **"Somente salvos" da §7** (Fase 4) — o filtro do acervo.

São o mesmo problema com duas caras. O desenho a escolher:

| Opção | O que muda | Custo |
|---|---|---|
| `articleId` nullable ao lado de `newsId` | uma coluna, um check | `@@unique` composto vira parcial; toda consulta passa a testar dois campos |
| Tabela polimórfica (`itemType` + `itemId`) | modelo novo | perde a FK; o dado de exibição vira responsabilidade da leitura |
| `Favorite` separado por tipo | `ArticleFavorite` próprio | duplica serviço e rota, mas cada um continua simples e com FK |

Não decidir isto antes torna a Fase 6 uma sequência de remendos.

**22.2 — "Somente salvos" quebra o cache da rota** 🔴 decidir antes de desenhar

`GET /api/news` hoje é público e cacheável. Com o filtro de salvos ele passa a
juntar `Favorite` e `News` e a devolver **resposta por usuário** — e um
`s-maxage` num proxy compartilhado ali seria vazamento entre sessões, exatamente
o que `utils/cache.ts` documenta como o motivo de o header ser por rota.

Ou o filtro vira uma rota autenticada própria (`/api/favorites` já é isso, e já
pagina), ou a `/news` ganha um caminho sem cache quando o parâmetro está
presente. A primeira reusa o que existe; a segunda mantém uma tela só.

**22.3 — `User` não tem onde guardar preferência** 🟠 migration nova

O modelo tem `email`, `name`, `image`, `role` e os timestamps. A §19 quer
categorias favoritas, temas, fontes, horário do briefing e tipo de alerta —
**nenhum deles cabe hoje**. E a §19 é explícita: *"não implementar toda a
personalização na primeira entrega; primeiro criar a arquitetura visual que
comporte isso"*.

Vale a mesma lição da Fase 0.5: **preferência é dado que só existe daqui para
frente**. Se a tela entrar antes da coluna, cada dia é um dia de escolha do
leitor que não foi guardada.

**22.4 — `Subscriber` e `User` não se conhecem** 🟠 afeta "newsletter settings"

São duas tabelas com `email` e nenhuma relação. Hoje funciona porque o
cancelamento é por token no e-mail, sem sessão. Mas "newsletter settings" dentro
do perfil precisa responder "este usuário está inscrito?" — e cruzar por
`email` em duas tabelas é a resposta frágil: o e-mail do provedor de login pode
não ser o da inscrição.

**22.5 — `favorites-list` é o último consumidor do `news-card` da V1** 🟡

A tela ainda monta uma grade de cartões da V1: `NewsCard`, `Skeleton` solto,
`grid-cols-3`. Quando a Fase 6 a migrar para os cards editoriais, **`news-card`
pode sair do repositório** — é o único lugar que ainda o importa.

**22.6 — Não existem `/profile` nem `/preferences`** 🟡 terreno limpo

As rotas de conta hoje são `/favorites`, `/signin` e o segmento `/admin`. Perfil
e preferências nascem do zero, e o guard de sessão + role já vive em
`app/[locale]/admin/layout.tsx` — o mesmo padrão serve para um segmento
`/account`, e página nova sob ele já nasceria protegida.

**22.7 — Página protegida não pode ser SSG** ⚪ armadilha já paga

`/favorites` é `force-dynamic` com um comentário explicando por quê: o
`redirect()` de sessão foi "assado" no HTML estático e mandava todo mundo para o
sign-in, logado ou não. Toda tela de conta nova herda essa restrição.

#### Ordem sugerida

1. **22.1 e 22.2 juntos**, porque são o mesmo problema — e são backend, como a
   Fase 0.5 foi para a Fase 3;
2. **22.3**, a migration de preferências, pelo mesmo motivo de "só existe daqui
   para frente";
3. as telas, com **22.5** saindo de graça no caminho.

**22.4** só bloqueia "newsletter settings"; dá para adiar se a fase for
recortada.

---

### 23. V2.0 Fase 6 — decisões de arquitetura e plano de execução 📋 decididas em 2026-08-21

> As quatro decisões que o item 22 deixou em aberto foram tomadas. Este item é
> o **plano de execução** da fase; o item 22 continua sendo o levantamento que
> as motivou.

#### As quatro decisões

**D1 (22.1) — `Favorite` polimórfico: `itemType` + `itemId`.**

```prisma
enum FavoriteItemType {
  NEWS
  ARTICLE
}

model Favorite {
  id        String           @id @default(uuid())
  userId    String
  itemType  FavoriteItemType @default(NEWS)
  itemId    String
  createdAt DateTime         @default(now())

  @@unique([userId, itemType, itemId])
  @@index([userId, createdAt])
}
```

Escolhido porque **"Salvos" tem de ser uma lista só**, notícias e briefings
ordenados pela data em que o leitor os salvou — duas tabelas paginadas por
`createdAt` não se juntam numa página sem ler as duas inteiras. O custo que a
tabela do item 22 atribuía a esta opção ("perde a FK") **já estava pago**:
`Favorite` nunca teve FK; a única relação declarada no schema é
`Article` ↔ `BriefingSource`.

A opção `articleId` nullable foi descartada por um defeito que o levantamento
não via: no Postgres `NULL` é sempre distinto de `NULL`, então
`@@unique([userId, newsId])` com `newsId` nulo deixaria o **mesmo briefing ser
salvo N vezes**. Corrigir isso pede dois índices únicos parciais em SQL cru.

Migration: renomear `newsId` → `itemId` e backfill de `itemType = 'NEWS'` em
tudo que já existe. Aditiva e reversível; produção tem favoritos reais.

**D2 (22.2) — o "somente salvos" vive em `/api/favorites`, e compõe.**

A rota autenticada que já existe e já pagina ganha as mesmas dimensões da
listagem (`category`, `search`, `from`/`to`, `source`, `sort`), e a `/news`
troca de fonte de dados quando o filtro está ligado. A `/news` pública segue
intocada e cacheável.

A alternativa ("a `/news` ganha caminho sem cache") caiu por um motivo que só o
código mostra: **o browser nunca fala autenticado com a API**. `lib/api.ts`
chama `NEXT_PUBLIC_API_URL` direto, sem token; só as rotas proxy do Next assinam
o JWT (`app/api/favorites/route.ts`). Ela exigiria uma rota proxy nova do mesmo
jeito — e ainda poria um desvio por usuário dentro da rota mais cacheada do
site.

**D3 (22.3) — preferências: só o que a tela honra hoje, em tabela própria.**

```prisma
model UserPreference {
  id         String          @id @default(uuid())
  userId     String          @unique
  categories Category[]      @default([])
  theme      ThemePreference @default(SYSTEM)
  createdAt  DateTime        @default(now())
  updatedAt  DateTime        @updatedAt
}
```

**"Horário do briefing" fica de fora**: o pipeline roda num cron único, e um
controle que o sistema não honra é o mesmo erro da pílula "Todas" da Fase 4 —
um número que não promete o que o clique entrega. "Temas" e "fontes" também
ficam para quando houver quem os consuma.

**E o opt-in de alerta saiu daqui na implementação.** Ele era para ser a
terceira coluna, mas o único canal de saída que existe é a newsletter, e ela é
`Subscriber` — o mesmo que a D4 acabou de amarrar ao usuário. Uma coluna
`alertOptIn` ao lado disso não seria "preferência ainda sem consumidor", seria
**duas fontes de verdade para a mesma resposta**, com a chance de discordarem no
dia seguinte. A tela de conta lê e escreve a inscrição, que é quem o envio
consulta.

Tabela própria, e não colunas em `User`, para o upsert de login não dividir
espaço com dado de produto (`upsertUser` roda a cada sign-in).

**D4 (22.4) — `Subscriber` ganha `userId` nullable.**

Preenchido quando um usuário logado se inscreve, e backfill por e-mail no
momento da migration. A leitura de "newsletter settings" é por `userId` com
fallback por e-mail. Cruzar só por e-mail mentiria quando o e-mail do provedor
de login não é o da inscrição — inscrito aparecendo como não inscrito, e um
clique criando inscrição duplicada.

#### O que a leitura do código acrescentou ao item 22

- **`useIsFavorite` baixa os 100 primeiros favoritos e testa no cliente**
  (`lib/queries.ts`). Com o "salvar" chegando ao briefing e a todos os cards
  editoriais, do 101º favorito em diante o coração mente. A fase entrega um
  `GET /api/favorites/ids` (só os ids, uma query por sessão).
- **`upsertUser` sobrescreve `name` e `image` a cada login.** Se o
  `/account/profile` deixar editar o nome, o próximo sign-in o desfaz. Nesta
  fase o perfil é **de leitura** (identidade do provedor, salvos, inscrição,
  sair); nome editável pede coluna própria e é escopo novo.
- **A migration de produção corre em paralelo com os deploys.** O `migrate.yml`
  dispara no push para `main`, junto com Vercel e Render — a mesma corrida que a
  seção "Fechar uma fase" do `CLAUDE.md` descreve. Migration só aditiva, e
  confirmar que ela terminou **antes** de medir.
- **`/api/news` não usa `withEditorialCache`** — quem usa são `home`,
  `trending`, `facets` e `related`. O `s-maxage` que o item 22 cita como risco
  chega à `/news` pela ISR da página (`revalidate = 3600`), não pela rota.
- **`news-grid` provavelmente sai junto com `news-card`** (22.5) — conferir os
  consumidores restantes na hora.

#### Plano de execução

**PR 1 — banco e API** (é a Fase 0.5 desta fase; nenhuma tela antes dele)

```text
[x] migration do Favorite polimórfico, com backfill itemType = NEWS
[x] migration do UserPreference
[x] migration do Subscriber.userId + backfill por e-mail
[x] favorite.service por tipo (list/add/remove) + hidratação por tipo na leitura
[x] GET /api/favorites com os filtros da listagem (D2) e GET /api/favorites/ids
[x] GET/PUT /api/account/preferences (autenticadas, sem Cache-Control)
[x] leitura de inscrição por userId com fallback por e-mail
[x] testes de API + docs/api.md + docs/v2/03-contratos-api.md

    -- o que o contrato novo obrigou a mexer junto --
[x] tipos compartilhados (união discriminada por itemType) e o cliente do web
[x] trending contava favorito: passou a contar só itemType NEWS
[x] proxy do Next unificado em lib/api-proxy.ts (cinco rotas assinando JWT)
```

**Entregue em 21/08 — 869 testes (825 → 869), lint, typecheck e build limpos.**
Três achados que o plano não previa:

- **O trending contava salvamento.** `getTrending` agrupava `Favorite` por
  `newsId` sem filtrar tipo; com briefing salvável, salvar o briefing do dia
  passaria a empurrar uma notícia no ranking. Hoje filtra `itemType: 'NEWS'`.
- **A migration é escrita à mão**, porque `migrate diff` resolveria o rename de
  `newsId` como DROP + ADD — apagando os favoritos que já existem em produção.
  Aplicada no banco local e conferida com `migrate diff` contra o schema: sem
  drift além do índice de `News.sourceUrl` que já faltava lá.
- **`meta.total` da lista de salvos passou a contar o que a lista mostra.** A
  versão anterior contava a linha do favorito, e o cleanup do Stage 8 apaga
  notícia com mais de 30 dias — o leitor via "12 salvos" e nove cards.

**PR 2 — telas de conta**

```text
[x] segmento /account com guard de sessão no layout (padrão do admin/layout.tsx)
[x] force-dynamic em todas — /favorites já paga essa conta desde a V1
[x] /favorites mantém a URL (está no menu mobile e na baseline) e migra para
    story-card-compact + estado vazio editorial
[x] save-button editorial no lugar do FavoriteButton da V1 (cards, news-detail
    e briefing)
[x] /account (perfil, leitura), /account/preferences, /account/newsletter
[x] /signin redesenhado — visual apenas, sem tocar no fluxo
[x] news-card sai do repositório (news-grid não existia mais)
[x] i18n pt-BR/en, testes web, suíte design-tokens verde

    -- a pendência da Fase 5 que este PR fecha --
[x] "salvar" no briefing (§8) — `/article/[date]` ganhou o botão
```

**Entregue em 21/08 — 892 testes (869 → 892), lint, typecheck e build limpos.**

Decisões que a implementação tomou:

- **O perfil é de leitura.** `upsertUser` reescreve `name` e `image` a cada
  sign-in: campo editável ali seria desfeito no login seguinte, sem aviso.
- **"Salvos" é uma lista só**, notícia e briefing na ordem em que foram salvos —
  é o que o `Favorite` polimórfico existe para permitir. `briefing-card-compact`
  nasceu para o briefing ter a forma do card compacto sem virar notícia.
- **O tema virou `lib/theme.ts`, com um escritor só.** São dois controles
  mexendo na mesma chave do `localStorage` (o botão do cabeçalho e as
  preferências da conta), e duas cópias da mesma gravação divergiriam no
  primeiro ajuste. `SYSTEM` **apaga** a chave em vez de gravar o valor atual:
  gravado, o tema deixaria de acompanhar o aparelho quando ele virasse à noite.
- **O tema é aplicado quando o `PUT` responde**, a partir do que ele devolveu —
  aplicar no clique deixaria a tela escura com a escolha não gravada se a
  chamada falhasse.
- **`/favorites` não se mudou para `/account/saved`.** É URL da V1, está no menu
  e na baseline visual; movê-la pediria um redirect permanente para não ganhar
  nada. Ela entra na `account-nav` como quarta aba.

**Falta o PR 3:** "somente salvos" na `/news` — a API já serve.

**PR 3 — "somente salvos" na `/news`** ✅

```text
[x] `saved` entra no estado da URL, zera a página e conta como filtro ativo
[x] a tela troca de fonte de dados: /api/favorites autenticada no lugar da
    listagem pública, com o recorte inteiro viajando junto
[x] contagem sai das pílulas e do seletor de fonte no modo salvos
[x] estado vazio próprio, e sem hero — o recorte não é uma edição
[x] o controle só aparece com sessão; `?saved=1` sem sessão mostra o acervo
```

**Entregue em 22/08 — 903 testes (892 → 903), lint, typecheck e build limpos.**

Duas decisões que a implementação tomou:

- **A contagem some no modo salvos.** As facetas contam o **acervo**; com o
  filtro ligado, a pílula "Esportes 223" abriria uma lista de dois itens — o
  mesmo defeito da pílula "Todas" da Fase 4, que lia 594 e abria 2.373. Pílula
  sem número continua filtrando; pílula com número errado é promessa quebrada.
  Vale também para o `(30)` ao lado de cada fonte no seletor.
- **`?saved=1` sem sessão mostra o acervo**, não uma tela vazia nem um erro. É a
  mesma regra de `?category=BANANA`: a query string é editável por qualquer um,
  e valor que a tela não consegue honrar cai no default em silêncio.

As duas consultas **nunca correm juntas** — `enabled` desliga a que não está
valendo, então ligar o filtro não dispara uma busca no acervo que ninguém vai
ler.

**A Fase 6 fecha aqui**, faltando o ritual contra produção (Lighthouse por rota
e baseline visual).

**Fechamento, contra produção:** Lighthouse por rota
(`gh workflow run "Lighthouse CI" --ref main`), baseline visual de produção nas
mesmas larguras, item deste arquivo marcado e **só o topo** do `CLAUDE.md`
atualizado.

#### Armadilhas que valem para esta fase

- Resposta por usuário **não** leva `Cache-Control` — é o que `utils/cache.ts`
  documenta.
- Campo novo tem de entrar no **schema de resposta** Zod, senão o
  `fastify-type-provider-zod` o descarta em silêncio.
- Nível de heading é decisão da página (`heading-level`), nunca do componente.
- Nada de relógio dentro do render — "salvo há 3 dias" é efeito, não JSX.
- Nome novo na escala tipográfica exige entrada em `TYPOGRAPHY_SCALE`.
- Bloco sem dado devolve `null` **e** o wrapper do grid junto.

---

### 24. V2.0 Fase 6 — Account ecosystem ✅ Concluída em 2026-08-22

> Três PRs, na ordem que o item 23 planejou: **#116** (banco e API), **#117**
> (telas de conta) e **#118** ("somente salvos" no acervo). O detalhe de cada um
> está no item 23; este item é o **fechamento** — o que a medição contra
> produção achou e o que a fase deixa para trás.

#### O ritual, contra produção

**Lighthouse por rota** ([run 32547642493](https://github.com/tavinholoco/newra-news/actions/runs/32547642493)):

| Rota | Performance | Acessibilidade | Best practices | SEO |
|---|---|---|---|---|
| `/pt-BR` | 94 | 100 | 100 | 100 |
| `/pt-BR/news` | 96 | 100 | 100 | 100 |
| `/pt-BR/article` | 96 | 100 | 100 | 100 |
| `/pt-BR/about` | 97 | 100 | 100 | 100 |
| `/en` | 94 | 100 | 100 | 100 |

**A primeira execução reprovou, e não era a mudança.** Disparada minutos depois
do merge, deu **83** de performance na `/pt-BR` (execuções 0,64 · 0,83 · 0,83)
enquanto a `/en` — a mesma página, outro idioma — deu 94. O 0,64 é o custo da
**regeneração da ISR** logo após o deploy. Dois `curl` na rota (0,23 s cada) e
uma segunda execução devolveram 94, sem uma linha de código mudar. O aviso
entrou no ritual do `CLAUDE.md`: **medir logo após o merge mede o deploy**.

**Baseline visual** — 20 imagens mudaram, e cada uma tem explicação:

| Imagens | Por quê |
|---|---|
| `news--*` (5), `news-detail--*` (3) | o ícone de salvar virou marcador (era coração) |
| `article-detail--*` (5) | o briefing ganhou o botão "salvar" |
| `signin--*` (3), `favorites-anon--*` (3) | o redesenho do sign-in (o `/favorites` anônimo cai nele) |

As que **não** mudaram são exatamente as que não têm controle de salvar nem
foram redesenhadas — home, histórico, `/about`, `/en` e a 404. A comparação
pixel a pixel do `news--375` confirmou: fora o ícone, as duas capturas são
idênticas, mesmas matérias e mesmas contagens.

#### O que a auditoria de fechamento achou

Nenhum item do checklist ficou de fora, mas duas coisas apareceram ao conferir a
fase inteira — as duas corrigidas antes de fechar:

- **A tela "Salvos" não paginava.** Pedia 100 itens e desenhava o que viesse,
  como na V1. Passou a não ter consequência quando o perfil, ao lado, anuncia
  "132 salvos": a lista mostraria 100 e nada diria que havia mais. A rota já
  paginava; faltava a tela usar, e agora a página mora na URL (`?page=`), com
  volta à primeira quando a última linha de uma página interna é removida.
- **A contagem de salvos do perfil não se atualizava.** `useToggleFavorite`
  invalidava as chaves de favoritos, mas não a da conta: salvar uma matéria e
  voltar para `/account` mostrava o número de antes.

#### O que a fase deixa para trás

- **Nome editável no perfil.** `upsertUser` reescreve `name` e `image` a cada
  sign-in; um campo ali seria desfeito no login seguinte, sem aviso. Pede coluna
  própria, e é escopo novo.
- **Temas, fontes e horário do briefing** (§19). Sem consumidor, e "horário"
  nunca terá enquanto o pipeline rodar num cron único.
- **Excluir a conta.** Ninguém pediu, e é fluxo com consequência jurídica.
- **A leitura de `/api/favorites` resolve os salvos inteiros antes de paginar.**
  É o que faz o `meta.total` prometer o que a lista mostra, e o conjunto é
  limitado pela conta. Com dezenas de milhares de salvos por pessoa vira
  consulta a otimizar — não é o caso hoje, e está documentado no serviço.

#### Números da fase

- **905 testes** (825 → 905): 537 na API (+35) e 368 no web (+45), 84 suites.
- **Sai do repositório:** `news-card` da V1 e seu teste; `favorite-button` virou
  `editorial/save-button`.
- **Documentação:** `docs/api.md` (favoritos reescritos + seção de conta), §10
  nova em `docs/v2/03-contratos-api.md`, fichas das telas em
  `docs/v2/02-sitemap-telas.md`, regras de conta e de i18n em
  `apps/web/CLAUDE.md`, e o ritual de medição no `CLAUDE.md` da raiz.

### 25. V2.0 Fase 7 — SEO, performance e acessibilidade ✅ Concluída em 2026-08-22

> Branch `feat/v2-seo`, PR único. O checklist da §28 tem dez itens; os cinco de
> SEO eram código a escrever, e as cinco auditorias eram medição. **Foi a
> medição que rendeu mais** — quatro defeitos que estavam em produção e que
> nenhum item do checklist nomeava.

#### O que a fase escreveu

| Peça | O que faz |
|---|---|
| `lib/seo.ts` → `pageMetadata` | a metadata inteira de uma página pública |
| `lib/seo.ts` → `alternatesFor` | canonical + hreflang + `x-default` |
| `lib/json-ld.ts` | `Organization`, `WebSite`, `NewsArticle`, `BreadcrumbList` |
| `components/seo/json-ld.tsx` | serializa um nó (ou `@graph`) com escape |
| `components/editorial/breadcrumb.tsx` | a trilha visível |
| `app/news-sitemap.xml/route.ts` | a janela de 48h do Google Notícias |

**Canonical.** Nenhuma rota declarava `canonical` — nem as públicas, nem as
`noindex`. O que havia eram **quinze cópias** manuais de
`{ 'pt-BR': '/pt-BR/x', en: '/en/x' }`, nenhuma com `x-default`. Agora o caminho
sem prefixo de idioma é escrito **uma vez por página** e o helper deriva o
canonical, os três `hreflang` e o `og:url`. O canonical é auto-referente: as duas
URLs servem o mesmo corpo em português, mas canonizar `/en` para `/pt-BR` tiraria
do índice justamente a versão que serve quem busca em inglês.

**JSON-LD.** O layout de idioma declara `Organization` + `WebSite` (com a
`SearchAction` apontando para a busca que existe); as telas de leitura declaram
`NewsArticle` + `BreadcrumbList` e referenciam a organização pelo `@id`.

> **A autoria segue quem escreveu.** Em `/news/[id]` o `author` é o veículo, o
> `publisher` é o Newra News e o `isBasedOn` aponta para a matéria original — é o
> par honesto de o corpo ser um trecho de RSS. No briefing o `author` é o site e
> as quinze fontes viram `citation`. Carimbar texto de terceiro como nosso é o
> mesmo erro que a §8 evita na interface, num lugar onde o buscador acredita.

**Trilha.** A visível e o `BreadcrumbList` recebem **a mesma lista**: o Google
pede que o dado estruturado descreva a trilha visível, e duas listas paralelas
divergem no primeiro degrau que alguém renomear. Ela substituiu o "← voltar" das
duas telas — dois controles de volta na mesma linha seriam a mesma ação duas
vezes — e as chaves `news.backTo`/`article.backTo` saíram dos JSONs junto.

**News sitemap.** É route handler e não `sitemap.ts` porque o
`MetadataRoute.Sitemap` do Next não emite o namespace `news:`.

> **Só as URLs `pt-BR`, e é decisão sobre o conteúdo.** As fontes RSS são
> brasileiras: o corpo é o mesmo texto em português nas duas URLs, e o que `/en`
> traduz é a moldura. Declarar `/en/news/{id}` com `news:language` inglês diria
> que ali há matéria em inglês que não existe. As duas URLs continuam no
> `sitemap.xml` geral, com o `hreflang` dizendo o que elas são. `news:language` é
> ISO 639 (`pt`), não o BCP-47 da rota. Medido: **734 URLs** na janela, dentro do
> teto de 1.000 do formato.

#### O que a medição achou — os quatro defeitos

Nenhum deles estava no checklist, e os quatro estavam em produção.

**1. A imagem de compartilhamento do site era inalcançável.** O matcher do
middleware exclui o que tem ponto (`sitemap.xml`, `icon.svg`, `robots.txt`), mas
as rotas de metadata **geradas** — `opengraph-image.tsx`, `apple-icon.tsx` — são
servidas em URL **sem** extensão. O middleware as tratava como página sem idioma:
`GET /opengraph-image` → 307 para `/pt-BR/opengraph-image` → 404. O mesmo para
`/apple-icon`, o ícone do iOS. Valia desde que os dois arquivos existem.

**2. A tela do briefing apontava para uma URL que nunca existiu.** Desde a Fase 5
o `og:image` e o `twitter:image` de `/article/[date]` eram `/opengraph-image.png`
— 404. Todo compartilhamento do briefing carregava imagem quebrada.

**3. A metadata do Next não faz merge profundo, e ninguém tinha percebido.** O
layout declara `openGraph: { type, siteName, locale }` e `twitter: { card }`; a
página que declara os seus **substitui o objeto inteiro**. Medido no HTML de
produção: nenhuma página tinha `og:type`, `og:site_name`, `og:locale` nem
`og:image`, e a Home, a `/news`, o histórico, a `/about` e a `/newsletter`
compartilhavam com `twitter:card: summary` em vez de `summary_large_image` —
porque as duas telas de leitura repetiam o valor à mão e as outras cinco não.
Repetir os quatro campos nas sete páginas resolveria hoje e quebraria na oitava:
o default agora vive em `pageMetadata`.

**4. O briefing exibia a véspera.** `Article.date` é data de calendário gravada à
meia-noite UTC, e `formatArticleDate` lia no fuso local. Em qualquer fuso
negativo — o Brasil é um — meia-noite UTC do dia 22 vira 21h do dia **21**. A URL
dizia `/article/2026-08-22` (o `toDateSlug` sempre usou UTC) e a página dizia
"sexta-feira, 21 de agosto"; no histórico, o mesmo card levava a um dia e
rotulava outro. E não era só cosmético: o servidor da Vercel roda em UTC e o
navegador não, então a mesma data saía diferente dos dois lados — a divergência
de hidratação da armadilha do relógio, agora vinda do dado em vez do `Date.now`.
`formatArticleDate` passou a ler em UTC; `formatDate`/`formatDateTime` continuam
no fuso local, que é o certo para um **instante** (o "membro desde" do perfil
migrou para `formatDate`).

#### As auditorias

**Imagem** — virou guarda, não passada manual (`tests/lib/images.test.ts`): nada
de `<img>` cru, `fill` sempre com `sizes`, `alt` sempre declarado (nem que vazio)
e `priority` só nos três lugares onde a imagem pode ser o LCP. As quatro regras
já valiam no código; nenhuma delas quebra build, lint ou tipo quando for violada,
que é a razão de existirem.

**Contraste** — `contrast:check`, 60 pares, **0 reprovando**. A trilha não
introduziu combinação nova: `ink-700` (11,22:1), `ink-500` (4,71:1) e `ink-950`
(17,70:1) sobre `paper` já estavam medidos.

**Teclado** — 40 elementos focáveis na tela da notícia, **todos com nome
acessível**, na ordem do DOM, com o skip link em primeiro. Um `h1`, nenhum salto
de nível de heading, 21 regras de foco no CSS gerado.

**Leitor de tela** — a árvore de acessibilidade não apontou defeito, e rendeu uma
melhora: as duas telas de leitura viraram `<article>`. A tela **é** um artigo e
nada dizia isso — era uma pilha de `div` com um `h1` no meio.

> **A árvore do painel deriva papel pela tag, não pelo cálculo do Chrome.** Uma
> `<section>` sem nome acessível apareceu como `region`, o que não é o papel
> real. Cheguei a registrar "dois landmarks `banner`" como achado antes de
> conferir — não era. Conferir no DOM antes de concluir a partir dela.

**Core Web Vitals** — o Lighthouse do ritual de fechamento, contra produção
aquecida. Ver abaixo.

#### Ajustes que a verificação pediu

- **A trilha quebrava em duas linhas.** Com `flex-wrap`, o degrau atual pedia a
  largura inteira **antes** de truncar e ia sozinho para a segunda linha — 52px
  de altura numa tela de 1280. Sem quebra, os ancestrais ficam `shrink-0` e só o
  atual encolhe: 24px em 1280 e em 375, sem rolagem horizontal.
- **`images: []` apagaria o default.** Em `/news/[id]` a foto só sobrescreve
  quando existe: ~30% do acervo não tem imagem, e uma lista vazia trocaria o
  cartão de marca por um cartão sem imagem nenhuma.

#### O ritual, contra produção

**Lighthouse por rota** ([run 32579866160](https://github.com/tavinholoco/newra-news/actions/runs/32579866160)), com o site aquecido (dois GETs por rota, ~0,2 s cada):

| Rota | Performance | Acessibilidade | Best practices | SEO |
|---|---|---|---|---|
| `/pt-BR` | 93 | 100 | 100 | 100 |
| `/pt-BR/news` | 91 | 100 | 100 | 100 |
| `/pt-BR/article` | 96 | 100 | 100 | 100 |
| `/pt-BR/about` | 98 | 100 | 100 | 100 |
| `/en` | 95 | 100 | 100 | 100 |

Gate verde nas cinco rotas. Acessibilidade, best practices e SEO em **100**;
performance entre 91 e 98. A `/news` caiu de 96 para 91 e a `/pt-BR` de 94 para
93 — dentro da faixa de aquecimento que a própria Fase 6 documentou, e o
JSON-LD acrescenta 1–2 KB de HTML por página. Não há audit reprovado.

**Antes de medir, conferi que a mudança estava no ar** — `/opengraph-image` e
`/apple-icon` respondendo **200 image/png** (eram 307→404), `/news-sitemap.xml`
com **732 URLs** e `news:language` em `pt`, `robots.txt` listando os dois
sitemaps, e as cinco rotas públicas com canonical, `x-default`, `og:url`,
`og:type`, `og:image`, `og:site_name` e `twitter:card: summary_large_image`.

**Baseline visual** — e foi ela que achou o defeito que o Lighthouse não pega.

> **A trilha foi ao ar com os degraus grudados.** O `flex-shrink: 1` ficou no
> `li`, e o `shrink-0` que eu tinha escrito estava no `<a>` de dentro — mas quem
> o flex encolhe é o item da linha. Com `min-w-0` junto, cada `li` clipava o
> próprio conteúdo: medido em produção, "Notícias" pedia 77px e recebia 51,
> comendo exatamente o chevron e o gap. A trilha renderizou
> "Home›NotíciasSaúde 'A geração sóbria'…" sem separador visível nenhum. O
> teste da fase media a **existência** dos degraus, não a largura deles — agora
> mede as duas coisas (`shrink-0` nos ancestrais, `min-w-0` só no atual, e um
> separador por degrau depois do primeiro).

Das 35 imagens que a captura mexeu, **nenhuma ficou sem explicação**:

| Imagens | Por quê |
|---|---|
| estáticas em 768 e 1440 (`about`, `newsletter`, `newsletter-unsubscribe`, `signin`, `favorites-anon`) | só a data do top-bar avançou (21→22/08). Os 375px **não** mudaram, e é a confirmação: o top-bar é `hidden md:block` |
| `home--*`, `news--*`, `article-history--*` | o pipeline diário rodou entre as duas capturas |
| `news-detail--*`, `article-detail--*` | a captura segue a matéria e o briefing **mais recentes**, e os dois trocaram (o manifest registra) |

A captura foi **descartada** em vez de commitada: ela registrava a trilha
quebrada, e baselinar um defeito faria a próxima comparação aprovar o erro. A
recaptura fica para depois deste deploy.

#### Números da fase

- **418 testes no web** (368 → 418, +50): `seo`, `json-ld`, `images`,
  `breadcrumb`, `json-ld` (componente) e `news-sitemap` são suites novas.
- **Guardas novas:** nenhuma página escreve caminho localizado à mão; toda
  `generateMetadata` passa por um dos dois helpers; as quatro regras de imagem; o
  escape do `<script>` (o conteúdo vem de feed de terceiro, e `JSON.stringify`
  não escapa `<`); a trilha visível igual ao `BreadcrumbList`; a data do briefing
  em UTC.
- **Documentação:** seção SEO reescrita em `apps/web/CLAUDE.md`, com as regras de
  metadata, de matcher e de fuso.

### 26. V2.0 Fase 8 — pré-requisitos: eventos de produto (banco e API) ✅ Concluído em 2026-08-22

> Branch `feat/v2-product-events`. É o **primeiro dos três PRs** dos
> pré-requisitos, e o único de backend — mesmo corte que a Fase 6 usou.

#### Por que este PR vem antes de qualquer slot

A §28 lista cinco itens de monetização e **nenhum deles é o primeiro passo**. O
`AdSlot` existe desde a Fase 3, reserva altura e não renderiza nada sem
inventário; o que falta para ligá-lo não é criativo, é **onde gravar a
impressão**. Sem `ad_view`/`ad_click` não há viewability, sem viewability não há
CTR, e sem CTR o "framework de experimento de preço" mede o nada.

#### O que entrou

| Peça | Papel |
|---|---|
| `packages/types/src/analytics.ts` | os 14 eventos e os vocabulários fechados |
| `model ProductEvent` + migration | uma tabela, `payload` em `Json`, dois índices |
| `routes/events/schemas.ts` | a união discriminada em Zod + a guarda contra deriva |
| `services/product-event.service.ts` | gravação em lote e o expurgo por idade |
| `POST /api/events` | ingestão pública e anônima, lote de 1 a 20, 30 req/min |

**Anônima por construção.** Não há `userId`, e-mail, IP nem User-Agent: o
`sessionId` é aleatório, de sessão, e não persiste entre visitas. É o que a §4
dos slots exige, e é o que permite a tabela existir sem virar dado pessoal.

**E é por ser anônima que a rota é chata com o corpo.** Não há sessão para
autenticar — a própria §4 proíbe o identificador que serviria para isso —, então
o que separa evento de lixo é o schema: tipo fora do catálogo, `source`
inventado, `sessionId` que não é UUID, `path` com query string, lote vazio ou
acima do teto → 400, e **nada é gravado**.

#### A guarda contra deriva, e o que ela pegou na primeira execução

O tipo em `packages/types` é o que o web escreve; o schema Zod é o que a API
aceita. Os dois descrevem o mesmo contrato em linguagens diferentes, e um campo
acrescentado só de um lado passa pelo build dos dois — aparecendo só como 400 em
produção. `SchemaMatchesSharedType` é uma linha que não gera código nenhum e
falha o `typecheck` no instante em que os dois discordarem.

> **Ela reprovou na primeira execução, e o achado era real.** Eu tinha escrito
> `z.nativeEnum(Category)` importando o `Category` do **Prisma** — que é união de
> literais — contra o `Category` de `packages/types`, que é um `enum` TS e
> portanto nominal: `"TECHNOLOGY"` não é atribuível a `Category`. Aqui não havia
> ponte a fazer: o valor vai para o `payload` JSON, nunca para uma coluna enum.
> O schema passou a validar contra o enum compartilhado, e a ponte entre os dois
> continua onde sempre esteve, no `editorial.mapper`.

#### Duas decisões de escopo, e o motivo de cada uma

- **Sem tabela de agregado diário.** A §4 pede um agregado que sobreviva à
  retenção de 90 dias, mas **hoje ninguém o leria** — e tabela sem consumidor é a
  armadilha da pílula de contagem da Fase 4 em outra forma. Ela entra com a tela
  de métricas de produto que a exibir.
- **Sem instrumentação.** Este PR não chama `track()` em componente nenhum: sem a
  camada e sem consentimento, seria evento que não sai.

Mas a **retenção entrou**, e era o que dava para esquecer: ingestão sem expurgo é
tabela que cresce para sempre. Ela vive na **etapa 8 do pipeline**, junto do
cleanup que já apaga notícia aos 30 dias e briefing aos 90 — mecanismo, não job
manual. Corta por `occurredAt` e não `createdAt`: o que a §4 limita é há quanto
tempo o comportamento aconteceu, não quando a linha chegou.

> **Foi o teste do pipeline que avisou da dependência nova.** O mock do Prisma
> não conhecia `productEvent`, então a etapa 8 lançou e caiu de INFO para WARN —
> exatamente o que aconteceria num ambiente sem a migration aplicada.

#### Um efeito colateral que valia a pena

`AdPlacement` e `AdFormat` **saíram** de `apps/web/lib/ads.ts` para
`packages/types`: o nome da posição viaja no payload de `ad_view` e a API o
valida, então declará-lo nos dois lugares faria um `placement` novo passar pelo
build dos dois e ser recusado em runtime. A tabela de alturas ficou onde estava
— ela é decisão de layout e só o web a usa.

#### Números

- **976 testes** (955 → 976): **558 na API** (+21) e 418 no web, 92 suites.
- A migration foi conferida com `prisma migrate diff` contra um shadow database:
  **"No difference detected"** — o SQL reproduz o schema.
- **Documentação:** seção "Eventos de produto" em `docs/api.md` e em
  `apps/api/CLAUDE.md`, com as regras de vocabulário, de deriva e de retenção.

#### O que vem a seguir

**PR 2 — camada e consentimento** (`lib/analytics/`, `lib/consent.ts`, o banner,
e a instrumentação dos eventos que já têm call site). O consentimento mexe em
toda página, e a camada nasce lendo a decisão: sem decisão, descarta. **PR 3 —
inventário e slots.**

### 27. V2.0 Fase 8 — pré-requisitos: a camada de analytics ✅ Concluído em 2026-08-22

> Branch `feat/v2-analytics-layer`. **PR 2 dos três.** O PR 1 (item 26) deu o
> banco e a rota; este dá o `track()` e liga os oito eventos que já têm ponto de
> disparo.

#### As quatro decisões tomadas antes da primeira linha

Foram perguntadas e respondidas antes de escrever código, porque cada uma muda o
trabalho:

| Questão | Decisão |
|---|---|
| Consentimento | **banner no PR 3**, camada já no PR 2 |
| `search.query` | **enviar, com higiene forte** |
| `subscription_intent` | **fora do PR 2** — o Newra Plus não existe |
| Escopo | **os 8 eventos com call site pronto** |

**O banner no PR 3, e não aqui.** A §5 do doc escreveu "nenhum evento sai antes
da decisão de consentimento", mas o desenho fechou depois: a camada é
*cookieless*, não tem identificador entre sessões e não fala com terceiro. O
tratamento se apoia em legítimo interesse (LGPD art. 7º, IX), e um banner hoje
interromperia a leitura em toda página sem portar decisão nenhuma — a mesma
armadilha do `AdSlot` renderizar caixa vazia sem inventário. O que muda isso é
anúncio personalizado, que é o PR 3. **A camada já nasce obedecendo:** DNT e GPC
são respeitados, um `denied` gravado vale, e quando o banner existir ele só
precisa gravar a decisão.

#### O que entrou

| Peça | Papel |
|---|---|
| `lib/analytics/index.ts` | `track()`, a fila e o transporte |
| `lib/analytics/consent.ts` | a decisão, DNT e GPC |
| `lib/analytics/session.ts` | o `sessionId`, em `sessionStorage` |
| `lib/analytics/sanitize.ts` | a higiene do termo de busca |
| `components/analytics/page-view.tsx` | evento de visualização numa página server |
| `app/api/events/route.ts` | o repasse same-origin |

**Os oito instrumentados:** `homepage_view`, `story_open`, `briefing_open`,
`category_view`, `search`, `favorite_add`, `share`, `newsletter_signup`.

> **O destino é uma rota do próprio Next, e não a API direto.** `sendBeacon` é o
> único transporte que o navegador promete entregar durante uma navegação — que
> é justamente quando o clique mais interessante acontece — e ele **não sabe
> fazer preflight**. Um POST `application/json` para o Render exigiria preflight
> e o beacon falharia em silêncio, sem erro em lugar nenhum. Same-origin, não há
> preflight a fazer.

#### O que o compilador cobrou, e estava certo

`source` e `position` nasceram como props **obrigatórias** nos cards. O
`typecheck` reprovou 13 usos e 30 linhas de teste — que é exatamente o ponto:
prop opcional deixaria um uso novo sem atribuição, e a falta só apareceria na
hora de ler a métrica.

E cobrou um erro de verdade: **`position` não existe no payload de
`briefing_open`**. Eu tinha exigido a prop nos dois cards de briefing, onde ela
não chegava a lugar nenhum — a armadilha do controle sem consequência, em forma
de prop. Saiu dos dois.

#### Três defeitos que a verificação achou

- **O `homepage_view` caiu no ramo errado.** A inserção automática pegou o
  primeiro `container-editorial` do arquivo, que é o do **estado vazio** da
  Home: o evento só dispararia nos dias em que o pipeline não rodou. Agora sai
  nos dois ramos — Home vazia continua sendo uma visita à Home.
- **A regra de "parece chave" descartava palavra longa sem dígito.** O teste de
  truncamento reprovou com 200 letras iguais; a mesma regra descartaria
  "anticonstitucionalissimamente", que tem 29 letras e é palavra de verdade. A
  regra passou a exigir **mistura de letra e dígito**, que é a forma de uma
  chave.
- **A API de produção ainda não serve `/api/events`.** Medido: a migration de
  #122 rodou (`Migrate (produção)`, 16:06 UTC, sucesso), mas
  `POST /api/events` responde **404** no Render três horas depois. A tabela
  existe e o código não subiu — o deploy do backend precisa ser conferido antes
  de o PR 2 medir qualquer coisa em produção. **Não é defeito deste PR**, e o
  proxy se comportou certo: repassou o 404 do backend sem inventar sucesso.

#### A verificação que sustenta o PR

Com o navegador apontado para a API de produção, um clique no hero da Home
produziu este payload no `sendBeacon` — capturado interceptando o transporte:

```json
{ "type": "story_open", "source": "hero", "position": 0,
  "path": "/pt-BR", "locale": "pt-BR", "category": "HEALTH",
  "sessionId": "ead86ed6-…", "occurredAt": "2026-08-22T19:12:18.146Z",
  "storyId": "13a1eaa9-…" }
```

Ele virou **teste na API**: o payload real do navegador, contra o Zod de
verdade, esperando 201. É a única asserção que prova que os dois lados
concordam sobre o formato do fio — as outras testam o schema contra o que o
próprio teste escreveu.

Também conferido no navegador: o `sessionId` está em `sessionStorage` e
**não** em `localStorage`, e o `path` sai sem query string.

#### Números

- **1.000 testes** (976 → 1.000): 558 na API (+1) e **442 no web** (+24), 93
  suites.
- **Documentação:** seção "Analytics" em `apps/web/CLAUDE.md`; a §3 de
  `docs/v2/04-analytics-e-slots.md` deixou de dizer "toggle do coração" — o
  coração virou marcador na Fase 6.

#### O que vem a seguir

**PR 3 — inventário e slots:** ligar o inventário, `ad_view`/`ad_click`, o
banner de consentimento e o `premium-cta`. Antes dele, **conferir o deploy do
Render**: sem `/api/events` no ar, a camada mede para o vazio.

Fora do PR 2, de propósito: os três eventos de scroll (pedem
`IntersectionObserver` novo nas telas de leitura) e `subscription_intent`.

### 28. V2.0 Fase 8 — pré-requisitos: slots, consentimento e profundidade ✅ Concluído em 2026-08-22

> Branch `feat/v2-ad-slots-consent`. **PR 3, o último dos pré-requisitos.** Fecha
> o catálogo em **13 dos 14** eventos.

#### Três decisões, e o motivo de cada uma

- **`subscription_intent` e `premium-cta` ficam de fora.** Não há plano, preço
  nem funil — CTA que não leva a lugar nenhum é a armadilha do controle sem
  consequência. O "reserved inventory" da §28 é atendido por **inventário de
  casa**: a newsletter, que é produto real com funil real.
- **O banner de consentimento é o gate de terceiro, e nasce desligado.** Mesmo
  padrão do `AdSlot`: existe, é testado, e liga com uma variável.
- **Um observador só** para `ad_view` e os três eventos de scroll — é a mesma
  primitiva, e duas implementações da mesma regra divergiriam no primeiro ajuste
  de limiar.

#### O `AdSlot` agora tem três estados, não dois

| `NEXT_PUBLIC_AD_NETWORK` | Consentimento | O que renderiza |
|---|---|---|
| ausente | irrelevante | inventário **de casa** — a newsletter |
| presente | `granted` | o espaço de terceiro, rotulado "Publicidade" |
| presente | qualquer outro | **nada** |

> **Inventário de casa não se chama "Publicidade".** Carimbar assim a promoção
> da própria newsletter seria mentir sobre a natureza do espaço — a mesma regra
> que impede a matéria coletada de ser carimbada como escrita por IA.

> **Rede sem consentimento não cai no criativo de casa.** A posição foi vendida;
> preenchê-la com outra coisa entregaria ao anunciante um espaço que ele pagou e
> não teve.

#### Consentimento: duas funções que discordam de propósito

`isTrackingAllowed` permite com `unset`; `isThirdPartyAllowed` nega. É a
diferença entre os dois tratamentos — medição anônima de primeira parte se apoia
em legítimo interesse, e carregar script que grava cookie e cruza comportamento
entre sites exige consentimento prévio e expresso. Está em duas funções para não
virar um `if` que alguém simplifica.

No banner: **recusar vem primeiro** na ordem de tabulação e tem o mesmo peso
visual, e ele é `dialog` com `aria-modal='false'` — `alertdialog` moveria o foco
à força, tirando do lugar quem está lendo.

#### O que a verificação achou

**Uma fragilidade real no `ScrollDepth`.** O guard do `requestAnimationFrame`
era o id do frame, zerado dentro do callback — o que **só funciona porque o rAF
do navegador é assíncrono**: a atribuição acontece depois dele, e com uma
implementação síncrona ela reescreve o `null` e trava o agendamento para sempre.
O stub síncrono da suite pegou; o guard passou a ser um booleano, que não depende
da implementação.

> **O painel do navegador não compõe frames, e isso é mais amplo do que "o
> screenshot falha".** Medido nesta fase: `requestAnimationFrame` **nunca**
> dispara, eventos de `scroll` **nunca** disparam (mesmo com `scrollY` e o rect
> mudando), e um `IntersectionObserver` novo, num elemento inteiramente visível,
> não recebe callback. `ad_view` e os três eventos de scroll ficaram, portanto,
> **cobertos por teste e não por navegação** — com `IntersectionObserver` e rAF
> de mentira, que é o que torna a regra de permanência verificável.

#### O que a verificação **conseguiu** provar no navegador

Com `NEXT_PUBLIC_ADS_ENABLED=true` e a API de produção:

| Estado | Observado |
|---|---|
| sem rede | dois slots, rótulo "Do Newra News", link para `/pt-BR/newsletter`, **altura reservada = altura real (100px)** |
| rede, sem decisão | banner com "Recusar" antes de "Aceitar", `aria-modal='false'`, foco não roubado, e **zero slots** |
| rede, `granted` | dois slots rotulados "Publicidade", sem criativo de casa, banner não volta depois do reload |

Reserva igual à altura real é a asserção que importa: é CLS zero medido, não
prometido.

#### Números

- **1.025 testes** (1.000 → 1.025): 559 na API e **466 no web** (+24), 96 suites.
- Suites novas: `use-in-view`, `scroll-depth`, `consent-banner`; a de `ad-slot`
  passou de 3 para 8 casos.
- **Documentação:** as duas variáveis de ambiente em `docs/setup.md`, e as
  seções de monetização e consentimento reescritas em `apps/web/CLAUDE.md`.

#### O estado do catálogo

**13 dos 14 instrumentados.** Fora: `subscription_intent`, que espera um plano
pago existir.

#### O que continua pendente, e não é código

**A API de produção segue sem `/api/events`.** Conferido de novo depois do merge
do #123: `POST` responde **404**. O `uptime` da API (3h50m às 19:57 UTC) bate com
o merge do #122 — então o Render **reiniciou** naquele momento e mesmo assim não
serve a rota; `/api/account` responde 401, o que mostra que a build tem a Fase 6.
Enquanto isso não for resolvido no painel do Render, **a camada mede para o
vazio**: os eventos saem, o proxy repassa o 404 e nada é gravado — sem quebrar
nada, que é o caminho testado.

### 29. V2.0 Fase 8 — anúncio cancelado, e a fase reescrita ✅ 2026-08-22

> Branch `refactor/v2-drop-ads`. **Decisão de produto:** o site não exibe
> anúncio. Este item registra o que saiu, o que ficou, e o que a decisão mudou
> no plano.

#### O que saiu

~750 linhas em sete arquivos, mais o vocabulário compartilhado e dois
namespaces de i18n:

| Peça | Por que existia |
|---|---|
| `components/monetization/ad-slot.tsx` | o espaço, com altura reservada e três estados |
| `lib/ads.ts` | inventário, formatos e alturas |
| `components/consent/consent-banner.tsx` | o gate de terceiro |
| `lib/use-in-view.ts` | a regra de viewability (metade por um segundo) |
| 3 suítes de teste | 27 casos |
| `ad_view`, `ad_click`, `AD_PLACEMENTS`, `AD_FORMATS` | o catálogo compartilhado |
| `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_AD_NETWORK` | as duas chaves |

**A alternativa era deixar dormente, e ela foi recusada com razão.** Código que
ninguém executa é a mesma armadilha do controle que não muda nada: cada mudança
de token, de chave de i18n ou do `cn` teria de mantê-lo verde para sempre, e
quem lesse o repo não distinguiria "ainda vai ligar" de "decidimos não". O git
guarda tudo (PR #124), e a engenharia continua legível nos itens 28 e 29.

**Visualmente não mudou um pixel:** os dois slots da Home já não renderizavam em
produção, porque `NEXT_PUBLIC_ADS_ENABLED` nunca foi ligado lá.

#### Duas consequências que a remoção obrigou a resolver

**1. A máquina de consentimento perdeu quem escrevesse nela.** `readConsent`,
`writeConsent` e o tipo `ConsentDecision` existiam para o banner. Sem ele,
`readConsent` lia uma chave que nada gravava — um `if` que nunca muda de lado.
Saiu tudo; ficou `isTrackingAllowed()`, que respeita **DNT e Global Privacy
Control**.

> Isso deixa o **direito de oposição** com um mecanismo só: o sinal do
> navegador. É o padrão para medição anônima de primeira parte — *cookieless*,
> sem identificador entre sessões, sem terceiro — e está registrado como item em
> aberto caso se queira um controle explícito na interface.

**2. A pasta `monetization/` ficou com um arquivo só.** O `newsletter-cta`
promove a **própria** newsletter: é conteúdo, não inventário. Foi para
`editorial/`, e a pasta deixou de existir — nome de pasta que descreve uma
estratégia cancelada é sinal falso para quem chega depois.

#### O catálogo de eventos: de 14 para 12

`ad_view` e `ad_click` saíram do tipo compartilhado e do Zod da API. Um cliente
antigo que ainda os mandasse recebe **400** — e há teste para isso, porque o
schema é o contrato.

`subscription_intent` **fica**, sem call site: está pronto para o dia em que o
Newra Plus existir, e até lá não finge medir nada.

#### O que a decisão mudou no plano

| Onde | O quê |
|---|---|
| §21 | "Monetização: estratégia proposta" virou "o que fica planejado"; fase 1 **cancelada**, fases 2, 3 e 4 **adiadas** |
| §22 | marcada como **histórica** — existia para decidir onde o anúncio entra antes de fechar o layout |
| §28, Fase 8 | "Monetização" → **"Medição de produto"**, com a tela de métricas como único item aberto |
| `docs/v2/02` | `ad-slot` e `premium-cta` fora do inventário de componentes |

> **"Experiência sem anúncios" saiu da lista do Newra Plus.** Era o item mais
> fácil de vender e o menos honesto — cobrar para tirar um incômodo que o
> próprio site cria. Sem anúncio, não há o que remover.

#### Números

- **998 testes** (1.025 → 998): 559 na API e **439 no web** (−27), 92 suites.
  É a única vez neste projeto em que o número cai, e cair é o resultado certo:
  os 27 casos testavam código que não existe mais.

#### O próximo passo

**A tela de métricas de produto, versão mínima** — entregue no **item 31**. E
ela achou uma contradição neste parágrafo: "sessões recorrentes" **não é
mensurável**, porque o `sessionId` morre ao fechar a aba. O gatilho passou a ser
assinantes ativos e contas.

### 30. O 404 do `/api/events`: não era o Render ✅ 2026-08-22

> Branch `fix/types-runtime-build`. Três PRs atribuíram este 404 ao deploy do
> Render. **Estava errado, e a causa era código.**

#### O diagnóstico, em ordem

1. **O build local produz a rota.** `pnpm turbo build --filter @newranews/api`
   emite `dist/routes/events/` e o `dist/app.js` registra `/api/events`.
2. **O artefato não sobe.** Rodando o mesmo comando do Render
   (`node apps/api/dist/server.js`), o processo morre antes de abrir a porta:
   `ERR_MODULE_NOT_FOUND` resolvendo `@newranews/types`.
3. **A causa.** O pacote tinha `"main": "./src/index.ts"` — código TypeScript —
   e um `build` que era `tsc --noEmit`, ou seja, **não emitia JavaScript**.
4. **Por que só agora.** Até o PR #122 a API só importava `type` desse pacote, e
   import de tipo **some na compilação**. O `product-event.service.ts` e o
   `routes/events/schemas.ts` trouxeram o primeiro import de **valor**
   (`PRODUCT_EVENT_RETENTION_DAYS`, `Category`, `EVENT_SOURCES`), que vira
   `require('@newranews/types')` no `dist`.

#### Por que o sintoma não parecia com a causa

Boot quebrado **não derruba a API**: o Render reprova o health check e mantém a
build anterior servindo. Daí o quadro que confundiu três PRs — `/api/health` em
200, `/api/account` em 401 (a Fase 6 estava lá) e `/api/events` em 404, tudo no
mesmo serviço.

> **E uma inferência minha estava errada.** Eu disse que o `uptime` da API batia
> com o merge do #122, logo ela teria reiniciado sem pegar o código. O plano
> free do Render **hiberna com ~15 min sem tráfego**: quem acordou o serviço
> naquele instante foi o meu próprio `curl`. `uptime` não diz nada sobre deploy.

#### A correção

`packages/types/package.json` passou a seguir o que o `@newranews/database` já
fazia: `main` e `types` apontando para `dist`, e `build` emitindo de verdade.

| Antes | Depois |
|---|---|
| `"main": "./src/index.ts"` | `"main": "./dist/index.js"` |
| `"build": "tsc --noEmit"` | `"build": "tsc"` |

Verificado com o artefato real: `POST /api/events` com lote vazio responde
**400** (o schema rejeitando) e com evento válido chega ao Prisma. Antes, o
processo não abria a porta.

#### A guarda, e por que ela precisava existir

**Nem o `tsc` nem a suíte veem este defeito.** Os testes rodam o **fonte** pelo
resolvedor do Vitest, que entende TypeScript; o `tsc` só checa tipo. Quem executa
o `dist` é o Node puro, e só ele reprova.

`apps/api/tests/build/runtime-deps.test.ts` varre o **fonte** atrás de import
de **valor** de pacote do workspace e exige que cada um publique JavaScript —
`main` com extensão `.js` **e** um `build` que não seja `--noEmit`. Conferido
nos dois sentidos: com a configuração antiga ela reprova; com a nova, passa.

> **A primeira versão varria o `dist` e reprovou no CI** — por um motivo que
> vale guardar: o job de teste roda `turbo test`, cujo `dependsOn: ["^build"]`
> constrói as **dependências** do pacote, não o próprio `apps/api`. Guarda que só
> funciona depois de um build que o CI não faz não guarda nada. A checagem
> passou a ser estática.

#### Números

- **1.000 testes** (998 → 1.000): 561 na API (+2) e 439 no web, 93 suites.

#### O que conferir no próximo deploy

`POST https://newra-news-api.onrender.com/api/events` com `{"events":[]}` deve
responder **400**. Se responder 404, a build no ar ainda é a antiga.

### 31. V2.0 Fase 8 — a tela de métricas de produto ✅ Concluída em 2026-08-22

> Branch `feat/v2-product-metrics`. **Fecha a Fase 8.** Era o único item aberto:
> a camada gravava e ninguém lia.

#### Antes de construir, a confirmação

O item 30 previa conferir o deploy antes de montar a tela sobre suposição.
Conferido em produção:

| Requisição | Resposta |
|---|---|
| `POST /api/events` `{"events":[]}` | **400** — o schema rejeitando lote vazio |
| evento válido | **201** `{"accepted":1}` |
| `source` inventado | **400** |

A rota está no ar e grava. (O evento válido do teste virou a primeira linha
real da tabela.)

#### A contradição que apareceu ao desenhar a tela

O plano dizia que a tela produziria **"o número de sessões recorrentes"** que
destrava patrocínio e Plus. **Ela não pode, e a impossibilidade é por desenho.**

O `sessionId` vive em `sessionStorage` e morre ao fechar a aba — é exatamente
isso que mantém a medição anônima e dispensa consentimento. Saber quem voltou
exigiria identificador persistente, que a §4 dos slots proíbe. Construir a tela
prometendo esse número seria a pílula de contagem da Fase 4 outra vez: um
número que promete o que não entrega.

**O gatilho foi corrigido no plano** para os dois números persistentes que a tela
passou a mostrar: **assinantes ativos** (que é literalmente o que um
patrocinador pede) e **contas criadas** (quem loga volta por definição). Sessões
continuam na tela como **volume**, com a legenda dizendo isso.

#### O que entrou

| Peça | Papel |
|---|---|
| `services/product-metrics.service.ts` | a agregação |
| `GET /api/metrics/product` | admin (JWT + role ADMIN), janela de 1 a 90 dias |
| `app/api/admin/product-metrics/route.ts` | o proxy que assina o JWT |
| `components/dashboard/product-metrics-client.tsx` | a tela, abaixo do painel do pipeline |

A tela responde, na ordem: **audiência** (assinantes, contas, sessões),
**leitura** (aberturas, 25%, 50% e a taxa de leitura completa), **cliques por
origem**, **categorias abertas**, **eventos por tipo** e **buscas sem
resultado**.

> **Uma consulta e a agregação em memória, de propósito.** As alternativas eram
> SQL cru com operadores de JSON — o que menos se consegue testar — ou seis
> `groupBy`, que são seis idas ao banco para uma tela. É a mesma dívida
> consciente da `/api/favorites`, com o mesmo aviso escrito no serviço: vira a
> consulta a otimizar quando a janela trouxer centenas de milhares de linhas.

> **A janela pára em 90 dias porque é a retenção do evento cru.** Uma janela
> maior mostraria queda onde houve **apagamento** — e o leitor concluiria que o
> site perdeu audiência.

#### Decisões menores que valem registro

- **A ordem dos cartões de audiência é deliberada**, e há teste para ela:
  assinante e conta antes de sessão. Quem lê "sessões" primeiro conclui que tem
  audiência recorrente sem ter.
- **Erro e zero não se confundem.** Consulta que falha mostra aviso, não zero —
  a mesma regra do `prefetch` que falha em `undefined`.
- **A janela entra na chave do TanStack Query.** Sem isso, trocar de 30 para 7
  dias mostraria o número anterior enquanto a consulta nova não resolve.

#### O que **não** foi verificado no navegador, e por quê

A tela exige sessão com role ADMIN. Ver o resultado real exigiria forjar um
token de admin contra a **produção** com o segredo do `.env.local` — e isso é
credencial de administrador do sistema no ar, não material de verificação.

Verificado sem credencial: o proxy responde **401 sem sessão**, a rota da API
responde 401/403/200 conforme o papel, a agregação está coberta por nove casos e
a renderização por doze — incluindo o **estado vazio**, que é o de hoje.

#### Números

- **1.026 testes** (1.000 → 1.026): **575 na API** (+14) e **451 no web** (+12),
  95 suites.

#### O que fica em aberto

- **A tabela de agregado diário**, reavaliável em ~90 dias: é quando o expurgo
  começa a apagar evento cru e a comparação entre meses deixa de existir. Entra
  sem retrabalho — o expurgo e a etapa 8 do pipeline já estão lá.
- **A tela nasce mostrando quase zero**, e zero é honesto: a ingestão entrou no
  ar hoje.

### 32. Auditoria de fechamento da Fase 8 ✅ 2026-08-23

> Branch `fix/lighthouse-warmup`. **A fase estava entregue; a auditoria achou um
> defeito operacional e duas derivas de documentação.**

#### O que está no ar, conferido

| Verificação | Resultado |
|---|---|
| `POST /api/events` `{"events":[]}` | **400** — o schema rejeitando |
| evento válido | **201** `{"accepted":1}` |
| `GET /api/metrics/product` sem token | **401** — a rota existe e guarda |
| `data-ad-placement` no HTML da Home | **0** — nenhum slot sobrou |
| Testes locais | 1.026 (575 API + 451 web) |

#### O defeito: o gate media o cold start, não a página

A primeira execução do Lighthouse deu **81** de performance na `/en` — doze
pontos abaixo do piso. O `CLAUDE.md` mandava aquecer e remedir, e foi o que fiz:
a `/en` subiu para 93 e **a `/pt-BR` caiu para 81**. O problema não sumiu,
**migrou para a página que estava fria**.

A causa ficou clara cruzando as rotas:

| Rota | Chama a API? | Score |
|---|---|---|
| `/pt-BR/about` | não | 97, 97 — estável |
| `/pt-BR`, `/en` | sim (`getHome`) | oscila 81 ↔ 94 |

**A API roda no plano free do Render, que hiberna com ~15 min sem tráfego.** As
duas páginas que a consultam regeneram a ISR sob demanda, e a requisição que
dispara a regeneração espera a API acordar. Medido: **4,9 s na primeira passada
contra 0,22 s na terceira**.

Ou seja: **o gate semanal de segunda 09:00 UTC ia reprovar por infraestrutura**,
e num horário em que ninguém está olhando — exatamente quando a API está há
horas dormindo.

#### A correção é mecanismo, não instrução

O `CLAUDE.md` mandava um humano aquecer o site **desde a Fase 6**. Passo que
depende de alguém lembrar não roda na segunda às 09:00.

O workflow ganhou o passo **"Warm production before measuring"**: duas passadas
em cada URL, lidas do próprio `.lighthouserc.json` (para as duas listas não
derivarem), com `curl -f` para uma rota quebrada falhar alto em vez de ser
aquecida e depois medida como score ruim.

**Provado na própria branch:**

| Rota | Performance | Acessibilidade | Best practices | SEO |
|---|---|---|---|---|
| `/pt-BR` | 92 | 100 | 100 | 100 |
| `/pt-BR/news` | 90 | 100 | 100 | 100 |
| `/pt-BR/article` | 97 | 100 | 100 | 100 |
| `/pt-BR/about` | 97 | 100 | 100 | 100 |
| `/en` | 91 | 100 | 100 | 100 |

Gate verde, ninguém em 81. **A `/news` em 90 raspa o piso** — fica registrado
para não ser confundido com o aquecimento se cair.

#### As duas derivas de documentação

- **`apps/api/CLAUDE.md`** dizia que a tabela de alturas "ficou em
  `apps/web/lib/ads.ts`" — arquivo removido no item 29.
- **`docs/v2/04-analytics-e-slots.md`** ainda listava `ad_view` e `ad_click` no
  catálogo (são doze eventos, não catorze) e descrevia a Parte 2 como
  especificação corrente. Ela virou **histórica**, com a lição que sobrevive:
  espaço reservado antes de o conteúdo chegar é o que protege o CLS — aplicado
  hoje no `story-image` e no `story-card`, sem anúncio nenhum.

#### A baseline visual não foi recapturada, e não por esquecimento

A Fase 8 **não mudou um pixel de rota pública**: os dois `AdSlot` da Home já
não renderizavam em produção (`NEXT_PUBLIC_ADS_ENABLED` nunca foi ligado lá) —
medido, zero `data-ad-placement` no HTML — e o `newsletter-cta` só trocou de
pasta. Recapturar agora traria só a diferença de conteúdo do dia, que é ruído.

#### Estado do projeto após a auditoria

**Fases 0 a 8 concluídas.** A próxima é a **9 (Backend review)** — a antiga
"Fase 9 — Release" virou quatro fases no item **33**.

---

### 33. A Fase 9 virou quatro — o plano das fases finais ✅ 2026-08-23

> Branch `docs/v2-final-phases`. **Nenhuma linha de código de produto.** A §28 do
> plano fechava com uma fase de oito itens de checklist ("Fase 9 — Release") e
> passou a ter quatro fases planejadas: **9 (backend review)**, **10 (frontend
> review)**, **11 (integração geral)** e **12 (ajustes finos e release final)**.

#### Por que quatro

Os oito itens da Fase 9 original eram todos de *verificação de saída* —
regressão visual, QA, Lighthouse, smoke, SEO, analytics, canary. Nenhum olha
para dentro do que oito fases construíram, e **os quatro defeitos mais caros
deste projeto não seriam achados por nenhum deles**: o schema que descartava o
que o serviço carregava (Fase 5), a imagem OG inalcançável (Fase 7), o pacote
que compilava sem emitir JavaScript (Fase 8) e o gate medindo cold start (item
32). Três dos quatro já estavam **em produção** quando foram achados.

#### A anatomia, e a camada obrigatória

Cada fase de revisão abre com **inventário fechado** (senão não tem critério de
parada) e fecha com a regra de triagem: **todo achado sai como correção
mergeada, guarda no CI, ou dívida com gatilho numérico** — nunca como item de
lista.

Sobre isso, **duas trilhas obrigatórias em todas as quatro fases**: o eixo `S`
(segurança) e o eixo `T` (testes e guardas), com duas regras próprias:

- **achado de segurança não vira dívida sem aceite de risco escrito** — qual é o
  risco, quem aceita, o que mudaria a decisão;
- **todo achado de segurança sai com o teste que o mantém fechado** — o
  `runtime-deps.test.ts` é o modelo: não conserta nada, impede que volte.

A superfície é dividida para não haver sobreposição nem buraco: **9** cuida do
servidor, **10** do navegador, **11** da costura, **12** do gate. Nenhum dos dois
eixos é adiável para a fase seguinte.

#### O que a análise já achou, planejando

Não era o objetivo, mas a varredura para montar o inventário achou quinze coisas
verificadas. As que mais pesam:

| Achado | Fase | Como foi verificado |
|---|---|---|
| **O site não tem cabeçalho de segurança nenhum** — a API tem o conjunto do helmet | 10.S | medido em produção |
| **O feed RSS escreve no mesmo canal das instruções da IA** — sem delimitador, sem escape, e a saída publica sozinha | 9.S | leitura de `ai-prompts.ts` + `formatNewsItems` |
| **116 advisories** (`pnpm audit`), **102 em produção, 40 high** — `next` só corrigido na 15, `fastify` na 5 | 9.S/10.S | `pnpm audit --prod` |
| `POST /api/auth/upsert` no código e ausente da `docs/api.md` (34 rotas × 32 documentadas) | 9.1 | comparação rota a rota |
| Sem `trustProxy` e com todo tráfego server-side saindo da Vercel, o balde de rate limit **pode ser um só** — o teto de 30/min da `/api/events` viraria teto global de ingestão | 9.S | **hipótese**, com experimento definido |
| CORS permite só `GET`/`POST`, e existem 2 PUT + 2 DELETE — funcionam por passarem pelo BFF | 9.S/11.S | leitura + contagem de rotas |
| `render.yaml` não declara `AUTH_JWT_SECRET` nem `ADMIN_EMAILS` | 11.7 | leitura do blueprint |
| Nenhuma chamada `fetch` do web tem timeout, com a API hibernando no plano free | 11.2 | varredura por `AbortSignal`/`timeout` |
| Playwright instalado, **sem config e sem uma única spec** | 11.T | `find` por `playwright.config` e `*.spec.ts` |
| `@newranews/web` sem `test:coverage` — o piso de 70% do CI mede só a API | 10.T | leitura do `package.json` |
| §26 promete **error rate, API latency e cache hit rate**; nenhuma instrumentação existe | 9.5/11.3/13.2 | varredura por `onResponse`, `latency`, `p95` |
| 53 de 75 componentes são `'use client'` (21 de 28 na camada editorial) | 10.1 | contagem |
| Baseline com 6 imagens escuras em 3 rotas; **9 rotas sem referência dark** | 10.3 | contagem em `docs/v2/baseline-v2/` |
| `remotePatterns: hostname: '**'` — otimizador de imagem aberto a qualquer host | 10.6 | leitura do `next.config.js` |
| Zero tags e nenhum CHANGELOG; README com capturas e texto da V1 (16/08) | 13.4 | `git tag` + `ls docs/screenshots` |

**Uma coisa saudável, registrada de propósito:** o `article-body` não é um
renderizador de Markdown — devolve nós de React —, e a decisão tomada por peso
de bundle **também é a mitigação de XSS** do texto gerado por IA. Isso precisa
estar escrito, porque trocar por `react-markdown` um dia perderia a propriedade
junto.

#### A varredura de dependência mudou o cronograma

O plano original punha a varredura na fase de release, como gate. Rodada em 23/08, ela
devolveu **40 advisories high em dependências de produção**, e dois deles só se
resolvem em **major de framework** (`next` 14 → 15, `fastify` 4 → 5). Major de
framework na fase de ajuste fino seria mexer na fundação depois de as três
revisões terem certificado o que está em cima. A medição passou para **9.S** e
**10.S**; a **13.S** ficou com o gate.

#### Certificação de que a Fase 9 pode abrir

Rodado nesta branch, em 23/08:

| Verificação | Resultado |
|---|---|
| `turbo lint` + `turbo typecheck` | **10 tarefas, 0 falhas** |
| `turbo test` (API, sem cache) | **575 testes em 45 suítes** |
| `turbo test` (web) | **451 testes em 50 suítes** |
| `turbo test:coverage` (API, sem cache) | **98,03% stmts · 93,48% branch · 98,76% funcs** |
| `turbo build` | **4 tarefas, 0 falhas** |
| `GET /api/health` em produção | **200** |
| `origin/main` | PR #129 mergeado (`3e60b61`) |

**1.026 testes verdes, build limpo, produção no ar.** A Fase 9 abre sem dívida
de suíte herdada.

#### Correções de deriva incluídas

- A §28 marcava a **Fase 8 como "🔶 em andamento"** com a tela de métricas
  desmarcada, embora ela esteja concluída desde 22/08 e auditada em 23/08.
  Passou a ✅, com os itens 31 e 32 referenciados no checklist.
- A §29 ganhou as quatro branches novas (`review/v2-*`, `release/v2.0`) e a
  regra de que, em fase de revisão, **a branch é guarda-chuva e cada eixo sai em
  PR próprio** — com `S` e `T` sempre separados.

#### Onde ficou

- **O plano das quatro fases:** `docs/Newra-News-V2-Frontend-Redesign-Plan.md`,
  §28 — "As quatro fases finais", com "Anatomia de uma fase de revisão", "A
  camada de segurança e testes" e uma seção por fase.
- **A ordem:** 9 ‖ 10 → 11 → 12, em "Ordem, paralelismo e branches".

---

### 34. V2.0 Fase 9 — Backend review ✅ Concluída em 2026-08-23

> Branch `review/v2-backend`. Os seis eixos da §28 fechados: **9.1** (contrato
> HTTP), **9.S** (segurança do servidor), **9.3** (dados e consultas), **9.4**
> (pipeline), **9.5** (observabilidade) e **9.T** (testes e guardas).
>
> **575 testes em 45 suítes → 728 em 54.** Cobertura da API: 98,03% → **98,71%
> stmts**, 93,48% → **93,32% branch**, 98,76% → **99,45% funcs**. Advisories de
> produção em `apps/api`: **21 → 6** (16 high → 3); no repo inteiro, 102 → 83
> (40 high → 25).

#### 9.S — o balde de rate limit era um só para a internet inteira

**A suspeita mais séria do plano, confirmada por medição em produção.** Três
requisições com `X-Forwarded-For` diferentes na mesma janela de 60s devolveram
`x-ratelimit-remaining` **98, 97 e 96** — um contador só. Sem `trustProxy`, o
Fastify usa o peer do socket como `request.ip`, e atrás do proxy do Render o
peer é o proxy.

A consequência era exatamente a que a §9.S previu, e silenciosa: todo o tráfego
server-side sai da Vercel, e a ingestão de eventos passa pela rota
`/api/events` do Next. Com balde único, o teto de 30/min daquela rota era **teto
global de ingestão**, e a tela de métricas que fechou a Fase 8 subcontaria sem
sinal nenhum — 429 num `sendBeacon` não tem retorno que o cliente leia.

`trustProxy: 1`, e não `true`: `true` confia na ponta **esquerda** do
`X-Forwarded-For`, que é escrita pelo cliente, e escapar do limite seria mandar
um IP novo por requisição. Com `1`, só o último hop conta. As três guardas estão
em `tests/security/server-hardening.test.ts`, e a primeira delas foi verificada
reprovando com o `trustProxy` removido.

#### 9.S — o feed escrevia no mesmo canal das instruções da IA

Sem delimitador, sem escape, e a saída **publica sozinha** (Stage 7 persiste,
7.5 manda e-mail aos assinantes, a Home exibe). A revisão não resolveu o
problema inteiro — decidiu a fronteira, em três camadas:

1. **fronteira declarada** — o material vai entre `MATERIAL_START` e
   `MATERIAL_END`, e o system prompt manda tratar tudo ali como dado, nunca como
   instrução;
2. **o material não falsifica a fronteira** —
   `neutralizeMaterialDelimiters` neutraliza um delimitador escrito dentro de um
   item (o único ataque que é *bypass* e não persuasão) e some com a quebra de
   linha, que é como se falsifica o rótulo de campo do item seguinte;
3. **a saída fora do formato é recusada** — `parseMarkdownResponse` aceitava
   qualquer coisa: sem `# `, pegava a primeira linha não vazia como título e
   seguia em frente. Uma resposta que obedecesse ao material em vez das
   instruções virava briefing publicado com o pipeline registrando sucesso.

**O que a camada 2 deliberadamente não faz:** filtrar frases suspeitas. Lista de
palavra proibida em texto jornalístico é falso positivo garantido — uma matéria
*sobre* injeção de prompt seria a primeira censurada — e não fecha nada, porque
a mesma ordem se escreve de mil maneiras. Há teste para isso também.

A montagem do prompt saiu dos dois providers para `buildArticleUserPrompt`: cada
um fazia `ARTICLE_USER_PROMPT + formatNewsItems(items)` por conta própria, e um
terceiro provider nasceria sem o fechamento do bloco — que é a condição que a
fronteira existe para impedir. O sufixo entra no hash de
`ARTICLE_PROMPT_VERSION`, senão mexer na fronteira não mudaria a versão gravada
e dois briefings sob regras diferentes ficariam indistinguíveis.

#### 9.S — os outros cinco achados

| Achado | O que era | O que ficou |
|---|---|---|
| `purpose` do JWT | conferido **dentro** do handler do `/api/auth/upsert` e ignorado nas outras; o token de upsert passava no `/api/favorites` | conferência no plugin, **simétrica** (a sessão recusa `purpose`, o upsert recusa a sessão). Nenhuma ponta do frontend mudou — o BFF já assinava a sessão sem `purpose` |
| `/dev/dashboard` | aceitava o `JOB_SECRET` por `?secret=` — log de acesso, histórico, `Referer` | POST com o segredo no corpo; o que fica no browser é uma **assinatura com prazo** em cookie `HttpOnly`, nunca o segredo |
| erro 500 | devolvia `error.message` de qualquer erro (nome de tabela, trecho de SQL, string de conexão em falha de Prisma) e **não logava nada** | frase fixa + `x-request-id`; o erro inteiro vai para o log |
| CORS | `['GET', 'POST']`, com 2 PUT e 2 DELETE registrados | declara o que existe, com guarda que compara a lista com o roteador |
| CSP | `contentSecurityPolicy: false` | `default-src 'none'`, que é a que cabe num JSON; a única página HTML declara a sua, por nonce |

Além deles, montar a matriz de autorização (9.T) achou **`GET /api/jobs/:pipelineId`
público** devolvendo `log.error` — a mensagem crua da falha do pipeline. É o
mesmo vazamento que o error handler fechou para o 500, por outra porta. Fechar
não custou acesso: o `pipelineId` só existe na resposta do disparo, que já
exigia o segredo. E havia **três cópias** da checagem do `JOB_SECRET`, duas
delas sem passar pelo `assertJobSecret` — que agora compara em tempo constante.

#### 9.S — advisories: 21 → 6, e o aceite de risco das que sobram

`pnpm audit --prod` filtrado por `apps/api`. Overrides de `fast-uri`,
`brace-expansion` e `yaml` — todos patch/minor — fecharam 15 das 21, sendo 13
**high**. As seis restantes, com o aceite escrito que a §28 exige:

| Advisory | Risco hoje | O que mudaria a decisão |
|---|---|---|
| `fastify` — bypass de validação por `content-type` com tab (**high**) | **mitigado**: `content-type` com caractere de controle é recusado com 415 na porta, antes de o parser ser escolhido. Guarda em `tests/security/content-type-bypass.test.ts` | a major `fastify@5`, que é dívida da Fase 13 |
| `fastify` — DoS em `sendWebStream` (low) e spoof de `request.protocol`/`host` (moderate) | a API não usa `sendWebStream`; `protocol`/`host` não decidem nada, e o `trustProxy: 1` limita o alcance a um hop | idem |
| `find-my-way` — DDoS com HTTP/2 (**high**) | **não alcançável**: a API não serve HTTP/2 (`buildApp` não passa `http2`) | servir HTTP/2 |
| `@fastify/static` × 2 — travessia de caminho e bypass de route guard (**high**/moderate) | **não alcançável em produção**: o pacote só entra pela UI do Swagger, que deixou de ser registrada em produção nesta fase | reabrir a UI em produção, ou `@fastify/swagger-ui` passar a suportar `@fastify/static@10` |

> **Quem aceita:** Pedro Levi, 23/08/2026. As três da `fastify` saem juntas na
> major da Fase 13; as três de alcance zero saem quando o alcance mudar.

#### 9.1 — a `docs/api.md` documentava 32 rotas e o roteador registrava 34

`POST /api/auth/upsert` — a rota pela qual **todo usuário é criado** — não
estava escrita em lugar nenhum. Documentada, junto com o escopo do `purpose`.

Mas a saída do eixo não é a correção, é a guarda, e são duas:

- **`api-docs-drift.test.ts`** enumera o roteador e exige que cada rota apareça
  na `docs/api.md`, e que o documento não descreva rota que sumiu. A terceira
  asserção é a que segura as outras duas: um parser que devolvesse vazio faria
  as duas passarem para sempre.
- **`response-schema-contract.test.ts`** confere o schema de resposta contra **a
  coluna do Prisma**, e não contra o `select` do serviço. É a guarda que não
  existia quando o `articleItemSchema` da V1 descartou os campos de auditoria e
  as 15 fontes que o serviço já carregava. Coluna nova reprova até alguém
  decidir se ela sai na resposta ou entra na lista de omitidas — com o motivo
  escrito.

O `servers` do OpenAPI anunciava `http://0.0.0.0:3001` em produção, que é o bind
e não é endereço de ninguém. Passou a sair de `API_PUBLIC_URL`, e a **UI**
deixou de ser registrada em produção — o documento continua sendo gerado sempre,
porque é dele que as guardas leem.

#### 9.3 — as quatro migrations nunca tinham rodado do zero

O banco local está baselinado com `migrate resolve`, que marca como aplicada sem
executar o SQL; produção recebeu `migrate deploy` uma vez, sem ninguém comparar o
resultado. O replay em banco limpo (23/08): as quatro aplicaram, e
`prisma migrate diff` contra o `schema.prisma` devolveu **"No difference
detected"**.

O replay também virou fato o que era conhecimento oral: o índice único de
`News.sourceUrl` **existe** no que as migrations produzem e **não existe** no
banco local — 5 índices contra 4. É por isso que só o ambiente de
desenvolvimento acumula título repetido.

O replay não cabe no CI (a suíte roda sem banco, de propósito), então ficou
guarda **estática** em `tests/build/migrations.test.ts`: `migration.sql` não
vazio, sem saída de CLI colada dentro — o defeito que a Fase 0 achou —,
`migration_lock.toml` com provider, e a constraint única presente.

**Índices × consultas que de fato rodam.** Medido contra produção: **6.221
notícias**, **513/dia**. Com a retenção de 30 dias, o teto do acervo é ~15.400
linhas — `News` é tabela **limitada**, não crescente. O plano da listagem com
filtro de categoria é `Index Scan Backward` no `publishedAt` com filtro, e nesse
tamanho não há índice faltando. O composto `(category, publishedAt)` entra
quando a retenção crescer ou o volume diário dobrar, e não antes.

#### 9.4 — o dia em que o pipeline não roda

As quatro perguntas da §9.4, agora com teste
(`tests/services/pipeline-degraded.test.ts`, 17 asserções):

- **se a etapa 6 falha, a 8 não roda** — e isso é o certo: no dia sem briefing o
  cleanup **não apaga acervo** de um produto que já está degradado. As notícias
  do dia entram assim mesmo (a 4 vem antes da 6), o run é marcado `FAILED` com
  `errorStage: 6`, e feed vazio aborta na 5 em vez de mandar o modelo inventar o
  dia;
- **falha não-crítica não derruba o resto**: newsletter que estoura não impede
  cleanup nem métricas, cleanup que estoura não impede renormalização, e o run
  fecha `SUCCESS`. A newsletter não conta como `pipelineError` e o cleanup
  conta — distinção de produto, não de código;
- **idempotência**: o `findFirst` cobre `SUCCESS` e `RUNNING` no mesmo predicado
  (dois runs simultâneos disputariam o mesmo `upsert` do dia), o `skipDuplicates`
  se apoia na constraint única, e as fontes do briefing são substituídas na
  **mesma transação** — sem isso, uma falha entre o delete e o create deixaria o
  briefing sem fonte nenhuma;
- **retenção**: os quatro números (News 30d, PipelineLog 30d, Article 90d,
  ProductEvent 90d por `occurredAt`) têm teste. Quatro documentos os descrevem;
  este é o único que reprova quando o código discordar.

Do lado da Home, o dia sem artigo com acervo cheio: `briefing: null` e o resto
desenha. O schema declara `nullable()` — se não declarasse, a rota devolveria
500 num dia em que o produto só estava degradado.

#### 9.5 — medir, e não riscar

A §26 promete **error rate** e **API latency**, e não havia instrumentação
nenhuma: observabilidade rica do *pipeline*, zero da *API como serviço*. A §9.5
punha a decisão como bifurcação. **Medir saiu mais barato que riscar**: um
`onResponse`, um contador por padrão de rota e um histograma por bucket, mais o
`x-request-id` em toda resposta (o que liga o relato de fora à linha do log,
agora que o 500 não conta mais o que aconteceu).

`GET /api/metrics/http` (admin) devolve error rate, taxa de 4xx, p50/p95/p99/max
e a lista por rota. **Nada é persistido**, e o preço está escrito na resposta:
`since` e `uptimeSeconds` dizem de quanto tempo a janela fala, porque um
`errorRate: 0` logo depois de um deploy pareceria saúde e seria só ausência de
amostra.

> **O gatilho para persistir:** mais de uma instância no Render, ou a primeira
> pergunta que exija comparar duas semanas. Antes disso, uma escrita no Prisma
> por requisição para responder algo que se pergunta uma vez por semana é a
> tabela sem leitor de novo.

#### 9.T — o que os testes afirmam, não a porcentagem

- **A matriz de autorização** (`tests/security/authorization-matrix.test.ts`):
  rota × anônimo × sessão × admin × `JOB_SECRET` × token de upsert. O que a
  torna guarda e não documentação é ser **exaustiva sobre o roteador** — o
  último teste enumera as rotas registradas e exige linha para cada uma. Rota
  nova sem decisão de autorização reprova o CI. Foi montá-la que achou o
  `GET /api/jobs/:pipelineId`.
- **Uma correção de harness que valia mais que um achado:** as guardas de escopo
  do `purpose` estavam passando **pelo motivo errado**. O `env` é lido na carga
  do módulo, então setar `AUTH_JWT_SECRET` num `beforeAll` chega tarde,
  `verifyAuthJwt` recusava todo token por "auth não configurada", e o 401 vinha
  de graça. Teste que passa pelo motivo errado é pior que teste ausente: o `env`
  virou mock e há asserção de caminho feliz provando que o harness exercita o
  que diz exercitar.
- **`GET /api/news` nunca serializou uma linha.** `listNews` estava mockado em
  `{ data: [], total: 0 }` na suíte inteira, então a rota mais chamada do produto
  passava sempre por `data: []`. Com a lista vazia, a suíte não podia achar a
  versão daquele defeito da Fase 5 nesta rota.
- **Onde estavam os 6% que faltavam**, medido e não estimado: `env.ts` 64% (o
  `process.exit(1)` do boot, que não roda em processo de teste),
  `daily-pipeline.job.ts` 84% (o callback de erro do cron), uma linha
  inalcançável do histograma — e `src/providers/types.ts`, um arquivo **só de
  `interface`** que não emite JavaScript e era medido como 0% sobre 18 linhas
  inexistentes. Excluído por não ter o que cobrir; é a única exclusão desse
  tipo, por arquivo e não por padrão.

#### As duas dívidas ganharam o número que faltava

A §9.3 pedia que elas deixassem de ser frase:

- **`/api/favorites` resolve os salvos inteiros antes de paginar.** É o que faz
  o `meta.total` prometer o que a lista mostra. O ponto em que dói é **~5.000
  salvos numa conta**: aí o `IN` da hidratação carrega 5 mil ids para devolver
  20 linhas. E é observável sem instrumentação nova — `GET /api/account` já
  devolve `saved: { news, articles }`.
- **`/metrics/product` agrega em memória a partir de uma consulta só.** O ponto
  em que dói é **~200.000 linhas na janela de 90 dias** (≈60 MB de objetos numa
  requisição, num plano de 512 MB) — o que, a ~4 eventos por pageview, são
  **~550 pageviews/dia**. Abaixo disso, uma consulta e uma agregação em memória
  custam menos que seis `groupBy`.

#### Verificação

| Verificação | Resultado |
|---|---|
| `pnpm lint` (monorepo) | 5 tarefas, 0 falhas |
| `pnpm build` (monorepo) | 4 tarefas, 0 falhas |
| `pnpm test` (monorepo) | 4 tarefas, 0 falhas |
| `pnpm test` (API) | **728 testes em 54 suítes** |
| `pnpm test:coverage` (API) | **98,71% stmts · 93,32% branch · 99,45% funcs** |
| `pnpm audit --prod` (`apps/api`) | **21 → 6** advisories (16 high → 3) |
| replay das 4 migrations em banco limpo | aplicadas; `migrate diff` = "No difference detected" |
| balde de rate limit em produção | **medido**: 98 / 97 / 96 com XFF distintos — balde único, confirmado |

#### Verificação contra produção, pós-merge (24/08/2026)

O ritual do `CLAUDE.md`, contra o site no ar. **A primeira sondagem pegou o
deploy no meio do voo** — `/api/metrics/http` devolveu 404, que é a assinatura
da build antiga ainda servindo. Três minutos depois, tudo no lugar:

| Sonda | Resultado |
|---|---|
| `GET /api/metrics/http` | **401** — a rota existe e exige admin (404 seria a build antiga) |
| `GET /api/jobs/:pipelineId` | **401** — era pública e devolvia a mensagem crua da falha |
| `GET /api/docs` | **404** — a UI do Swagger não é servida em produção |
| headers de `/api/health` | `content-security-policy: default-src 'none';…` e `x-request-id` |
| `x-request-id` de entrada | **ecoado** (`prova-da-fase-9`), e gerado quando não vem |
| preflight de `DELETE /api/favorites/...` | **204**, `allow-methods: GET, POST, PUT, DELETE, OPTIONS` |
| `content-type` com TAB em `POST /api/events` | **415** |

> **O TAB no fim do valor devolve 400, e não é falha da guarda:** o `curl` apara
> espaço em branco à direita do header antes de enviar, então o caractere nunca
> sai da máquina. Com o TAB no meio (`application/json;\tcharset=utf-8`) a
> resposta é 415, como manda o teste.

**O balde de rate limit, medido de novo — e o resultado é o oposto do de antes.**
Antes do merge, três requisições davam `remaining` 98, 97, 96: perfeitamente
monotônico, porque a chave era uma só para todo mundo. Depois do merge, oito
requisições seguidas deram `99, 98, 98, 97, 96, 95, 97, 96` — **duas sequências
interleaved**. E o `uptime` do `/api/health` cresceu continuamente no mesmo
intervalo (167,4 → 170,1 s), o que descarta a explicação de duas instâncias:
**é um processo só, com duas chaves diferentes**, porque o IP de saída desta
máquina alterna num pool de NAT. A chave deixou de ser global e passou a
acompanhar o cliente, que é exatamente o que a correção fez.

> Uma medição de duas máquinas em redes diferentes continua sendo o teste
> canônico, e ela não é possível a partir de um host. Quem mantém isso fechado é
> a guarda do CI, verificada reprovando com o `trustProxy` removido.

**`API_PUBLIC_URL` não é verificável de fora**, porque a UI do Swagger deixou de
ser servida em produção — e é justamente por isso que **não bloqueia nada**: sem
a variável, o `servers` volta a anunciar o bind, num documento que produção não
expõe. Ela só passa a importar no dia em que a UI for reaberta.

#### O gate do Lighthouse, e o que ele escondia

`92 · 81 · 97 · 97 · 90`, e **verde**. A `/news` nove pontos abaixo do piso com
a execução passando: o LHCI faz assert **otimista** por padrão — confere a
melhor das três execuções (90) — enquanto o passo "Print scores" imprime a
representativa (81). Dois números para a mesma pergunta, e o gate sempre conferia
o mais generoso. Corrigido para `aggregationMethod: median`.

**E a causa da `/news` não é o que o `CLAUDE.md` mandava suspeitar.** O
aquecimento funcionou (0,16–0,56 s por rota, sem sinal de hibernação), e o audit
da execução ruim diz: **56 requisições na página, zero para a API**, a mais lenta
sendo o próprio documento em 214 ms. O que derruba o score é o **LCP de uma
`<img>` de card, em 4.390 ms**, servida por `/_next/image` a partir de
`s2-valor.glbimg.com`; os audits que caem são `uses-responsive-images` e
`image-delivery-insight`. É **entrega de imagem — §10.6**, e está roteado para
lá com a medição pronta.

**A correção foi provada offline, contra os artefatos da execução que passou
verde.** Mesmos 15 relatórios, dois configs:

```
config antigo (otimista):  All results processed!                    exit 0
config novo   (mediana):   × categories.performance failure          exit 1
                             expected: >=0.9
                                found: 0.89
                             all values: 0.89, 0.9, 0.81
```

Vale reparar no número: a mediana verdadeira da `/news` naquele run é **0,89** —
o "81" que a tabela imprimia é a execução *representativa*, que é um terceiro
número ainda. Os três discordavam, e só um deles decidia o gate.

> **A execução seguinte, já com a mediana, passou** — `92 · 90 · 97 · 99 · 92`,
> com a `/news` em exatamente 90. Não é contradição: é o que significa raspar o
> piso. A mediana da `/news` oscila entre 89 e 90, então **o gate vai reprovar
> de forma intermitente** até a §10.6 fechar. Intermitência aqui é sinal, não
> ruído: ela mede o quanto a rota depende de uma imagem de terceiro chegar a
> tempo.

A dispersão entre as três execuções, que a tabela de uma linha por rota
escondia:

| Rota | execuções | representativa | chama a API? |
|---|---|---|---|
| `/pt-BR` | 60, 90, 92 | 92 | sim |
| `/pt-BR/news` | 89, 90, 81 | 81 | não (ISR) |
| `/pt-BR/article` | 98, 96, 97 | 97 | não |
| `/pt-BR/about` | 98, 97, 97 | 97 | não |
| `/en` | 79, 92, 90 | 90 | sim |

---

### 35. V2.0 Fase 10 — Frontend review ✅ Concluída em 2026-08-24

> Branch `review/v2-frontend`. Os sete eixos da §28 fechados. **Onze achados**,
> todos saindo como correção mergeada ou guarda no CI — e **duas propostas do
> próprio plano medidas e derrubadas**, que é o que uma fase de revisão deveria
> produzir tanto quanto correção.

#### Inventário, conferido na abertura

| O que | Quanto |
|---|---|
| páginas | 15 (rotas `[locale]`) |
| componentes | 75, dos quais **52** são `'use client'` |
| módulos de `lib/` | 21 |
| rotas de BFF | 12 |
| chaves de i18n | 337 por locale, **paridade exata, zero órfã** |
| baseline visual | 12 rotas × 3 larguras — **43 imagens, 6 escuras** |
| suítes / testes | 50 / 451 |

**First-load JS por rota**, lido do build (compartilhado: 87,3 kB):

| Rota | First Load JS | | Rota | First Load JS |
|---|---|---|---|---|
| `/about` | **87,5 kB** | | `/admin/metrics` | 137 kB |
| `/newsletter/unsubscribe` | 98,7 kB | | `/admin` · `/signin` · `/article` | 139 kB |
| `/newsletter` | 122 kB | | `/[locale]` | 146 kB |
| `/account/newsletter` | 128 kB | | `/account` · `/favorites` | 156 kB |
| `/account/preferences` | 129 kB | | `/news` | 164 kB |
| | | | `/article/[date]` · `/news/[id]` | 166–167 kB |

#### 10.S — o site não tinha cabeçalho de defesa nenhum

A assimetria que o item 33 já apontava, agora corrigida: a API carrega o
conjunto do helmet desde a Fase 2 e uma CSP de verdade desde a Fase 9; o site
respondia **sem** `x-content-type-options`, `x-frame-options`,
`referrer-policy`, `cross-origin-opener-policy` e CSP. O que torna isso
reincidente é que **nada acusa** — sem `headers()` o build passa, o lint passa,
a suíte passa e as 15 páginas renderizam igual. Só um `curl -I` sabe.

**A CSP foi decidida medindo, não supondo.** O HTML de produção da Home tem
**63 scripts inline**: um é o `theme-init` (constante, hashável), um é o
`ld+json`, e os **61 restantes são chunks de Flight do App Router**, cujo
conteúdo é o payload daquela página — muda por rota e por regeneração da ISR.
Hash não fecha conjunto que muda; nonce fecharia, mas exige cabeçalho por
requisição, e ler `headers()` numa página do App Router a torna dinâmica.
Seriam as 15 páginas estáticas trocadas por render sob demanda para endurecer
uma diretiva. `script-src` fica com `'unsafe-inline'` e **a razão está escrita**.

O que sobra ainda paga: sem curinga nem `https:` no `script-src`, um
`<script src>` injetado não executa; `object-src 'none'` mata plugin;
`base-uri 'self'` mata sequestro por `<base>`; `frame-ancestors 'none'` mata
clickjacking.

Verificado contra um build de produção servido localmente: os seis cabeçalhos na
resposta de seis rotas, **zero evento `securitypolicyviolation`**, o script de
tema executando, 26 imagens carregando pelo otimizador e um `fetch` do navegador
para a API passando pelo `connect-src`.

#### 10.S — uma CLI de scaffolding estava na árvore de produção

O `shadcn` estava em `dependencies` e **nenhuma linha do produto o importa** —
é a CLI que gera componente. Dali ele arrastava `@modelcontextprotocol/sdk`,
`express`, `hono`, `ts-morph` e `@dotenvx/dotenvx` para a árvore de produção, e
toda advisory dessa subárvore contava como advisory de produção deste app.

**`pnpm audit --prod`: 83 → 36**, com 10 das *high* indo junto.

A guarda é o formato exaustivo que a Fase 9 firmou: **dependência de produção ⇒
consumidor declarado**, uma linha cada. Dependência nova reprova a suíte até
alguém escrever quem a importa em runtime — e escrever a linha é o que expõe o
"ninguém".

#### 10.S — o aceite de risco das 8 advisories *high* do `next`

As 21 advisories restantes do `next` só têm correção em **15.x**, que arrasta
`next-intl` 3 → 4 e `params` assíncrono nas 15 páginas. É fase própria, não item
de revisão — então é dívida com aceite escrito. **O que torna o aceite honesto é
que nenhuma das oito alcança esta configuração**, e cada "não alcança" é uma
afirmação sobre o código:

| Advisory | Por que não alcança |
|---|---|
| 3× DoS por Server Components / deserialização de RSC | não há Server Action |
| DoS no App Router via Server Actions | não há Server Action |
| SSRF em Server Actions em *custom server* | nem um nem outro |
| SSRF por upgrade de WebSocket | o app não serve WebSocket |
| Bypass de middleware no **Pages Router** com i18n | o app é App Router |
| SSRF em `rewrites` com host do atacante | não há `rewrites` |

**Cada premissa virou teste.** No dia em que alguém escrever a primeira Server
Action ou o primeiro `rewrite`, o aceite deixa de valer — e isso aparece no PR,
não numa varredura seis meses depois.

#### 10.4 — "a API disse não" e "a API não respondeu" eram a mesma coisa

O maior achado do eixo, e ele tinha causa única: `fetchApi` lançava um `Error` de
texto corrido, então **nenhum chamador conseguia perguntar qual das duas
aconteceu** — e os quatro pontos auditados colapsavam no pessimista.

| Onde | O que a tela **afirmava** |
|---|---|
| **Home** | "sem notícias hoje" — e a ISR guardava a afirmação por **uma hora** |
| `/news/[id]` e `/article/[date]` | **404 numa matéria que existe**, cacheado, e o buscador via o mesmo |
| cancelamento da newsletter | **"link inválido"** para quem só pegou a API dormindo |

A terceira é a mais cara: quem chega ali quer sair, e ser informado de que o
próprio link de descadastro não presta é ser mandado embora sem sair.

`ApiError` carrega o status, com `null` significando "não houve resposta". A Home
passou a usar `nullUnlessPublishing`: na revalidação o Next mantém a última
página boa e tenta de novo; no build da Vercel ele falha — e falhar é o que se
quer, porque a Vercel preserva o deploy anterior e o `CLAUDE.md` já registra que
os dois deploys disparam juntos e não terminam juntos. Antes esse desencontro
nascia como Home vazia em produção; agora nasce como build vermelho.

**E aqui o CI ensinou uma distinção que a revisão não tinha visto.** A primeira
versão simplesmente não capturava, e o job Build reprovou com `ECONNREFUSED` —
porque ele roda **sem API nenhuma, de propósito**: o `CLAUDE.md` afirma que
`build` não precisa de banco, como `lint` e `typecheck`. "Build" não é uma coisa
só: o da Vercel publica, o do CI só confere que compila. `nullUnlessPublishing`
separa os dois pela variável `VERCEL`, que vale também em runtime — e é o caso
de runtime que mais importa, porque é o único que acontece com gente lendo.

**A linha entre os dois casos de detalhe foi traçada contra a API real, não
suposta:** id fora do formato UUID devolve **400** com o erro do Zod, UUID válido
sem linha devolve **404**. Os dois significam que o recurso não pode existir, e
tratar só o 404 mandaria a URL digitada errada para a página de erro — que
responde 200 dizendo "algo deu errado" onde o certo é "não encontrada".

A auditoria também removeu `getLatestArticle`/`useLatestArticle`: mortos desde a
V1, nenhuma tela os chama, e o que restava neles era um `try/catch` apagando
qualquer falha — o padrão que a revisão foi caçar, mantido vivo por código morto.

**A matriz de estado saiu como teste, não como tabela**: 15 linhas, 4 colunas, e
tela que promete esqueleto e não desenha esqueleto reprova.

**`staleTime` × `revalidate`:** contam coisas diferentes, e de propósito. O HTML
da ISR pode ter até **1 h**; o cliente considera o dado fresco por **5 min** e
então rebusca. O primeiro é a idade máxima do que chega pronto; o segundo, a
janela em que a tela se corrige sozinha. Nenhum ajuste — a nota existe para a
pergunta não voltar.

#### 10.4 — o soft 404, que não deu para corrigir aqui

`notFound()` dentro de rota com `revalidate` e `not-found.tsx` **aninhado**
responde **HTTP 200**, não 404. Conferido que **não é o middleware**:
`/pt-BR/rota-que-nao-existe` passa pela mesma reescrita do `next-intl` e responde
404 corretamente. Só o Next 15 corrige — mesma dívida das advisories.

**O que segura o estrago é o `noindex` no `generateMetadata` do caminho de
falta**, e essa linha ganhou guarda, porque ninguém lembraria de mantê-la.

#### 10.2 — a preferência declarada e desobedecida

O `globals.css` derruba animação e `scroll-behavior` sob
`prefers-reduced-motion`, o que dava a impressão de que a preferência valia em
todo lugar. **Não valia:** `scrollTo({ behavior: 'smooth' })` passa por cima da
regra de CSS, e as duas listagens paginadas faziam exatamente isso — os dois
únicos lugares do produto com rolagem programática.

As mesmas duas linhas tinham um segundo problema: rolavam a janela e **deixavam
o foco no botão de paginação**, agora fora da tela. Para quem usa teclado, o
próximo Tab salta de volta ao rodapé sem explicação; para quem usa leitor de
tela, **nada anuncia que a página mudou**. Mover o foco para a região de
resultados resolve os dois, e a região é nomeada pela contagem — conferido no
navegador: clicar na página 2 leva o foco para lá e o nome acessível lê
"2.373 notícias".

**O erro do formulário era anunciado uma vez e ficava órfão do campo.** O
`role='alert'` dispara quando a mensagem aparece — e foi isso que a auditoria da
Fase 7 conferiu. Mas quem volta ao campo ouve só "e-mail, entrada inválida":
`aria-invalid` diz *que* está errado e nada dizia *o quê*. O formulário aparece
duas vezes na mesma página, então o id da descrição é por instância.

Reflow a 200% de zoom (viewport de 640 px) conferido sem estouro horizontal.

#### 10.3 — a 404 ia ao ar sem uma linha de CSS

**Nove das doze rotas nunca tinham sido capturadas no escuro**, e a razão escrita
ao lado da configuração — "não acrescenta informação nova nas páginas de
formulário" — não sobreviveu à medição: o escuro é exatamente onde token errado
aparece. Toda rota passou a ter referência escura em 1440, e as três telas de
conteúdo mantêm o 375. **51 imagens, 15 escuras.**

A primeira captura achou algo maior que um token. **A 404 — a página que todo
endereço errado do site alcança, inclusive os com prefixo de idioma —
renderizava com folha de estilo nenhuma**: Times New Roman, link azul
sublinhado, fundo branco mesmo no tema escuro. Conferido em produção: o HTML
dela não tinha `<link rel="stylesheet">` nenhum, enquanto a Home carregava 56 kB.

E o comentário no arquivo **afirmava o contrário do que acontece**: dizia que as
rotas sem locale são redirecionadas e que o 404 localizado seria o usado, e que
aquele era "apenas o fallback final". No App Router, caminho que não casa com
arquivo de rota nenhum não cai dentro do segmento `[locale]` — o roteador não
casa nada e renderiza o `not-found` da **raiz**.

A causa é de empacotamento: o `globals.css` era importado pelo layout de idioma,
e o Next prende o chunk à entrada que o importa. Importar nos dois lugares **não
resolve** — o Next deduplica e o chunk continua onde estava; medido, a 404 seguia
recebendo 3,4 kB de `@font-face` e nada mais. Ele precisa morar **só** na raiz.
A página também precisava do próprio `ThemeInit`.

**Estava assim desde que a página existe, e estava na baseline versionada**, na
captura clara, sem ninguém olhar.

E a varredura de cor crua tinha um buraco: exigia sufixo numérico, então
`bg-white`, `text-black` e os cinzas neutros passavam batido — as classes que
somem no claro e ficam ilegíveis no escuro. As quatro ocorrências que existem são
**véu sobre conteúdo** (preto translúcido sobre foto ou sobre a página), que deve
ser fixo nos dois temas; viraram exceção declarada, e uma quinta reprova.

#### 10.6 — o otimizador aberto, e a lista que teria quebrado 22% das imagens

**Aqui a revisão do próprio código pegou o erro antes de ele ir ao ar**, e o
motivo de ele ter passado vale mais que a correção: a primeira medição amostrou
**100 itens por fonte**, que é exatamente a amostra que esconde o problema.

Varrendo o acervo inteiro — 3.000 de 6.441 itens — o quadro se inverte. **O
pipeline não ingere só os 13 feeds RSS: ingere também a NewsData.io**, que agrega
centenas de veículos.

| Medida | Valor |
|---|---|
| fontes distintas no acervo | **87** — só **12** em `rss-sources.ts` |
| hosts de imagem distintos | **95**, com 81 deles abaixo de 50 itens |
| cobertura da lista fechada | **77,6%** |
| imagens que virariam placeholder | **22,4% — 491 de 2.191**, em silêncio |

Ou seja: a primeira saída da §10.6 **não existe** — enumerar hosts de um agregador
de terceiro é lista que nasce incompleta. Fica a segunda, aceitar e registrar,
agora apoiada num número.

O que limita o custo do abuso, já que o host não pode: teto de `deviceSizes`
(**6** transformações por URL em vez de 8 × 8), **um** formato, e
`minimumCacheTTL` de 30 dias contra o default de **60 segundos**. **Gatilho:** o
aviso de cota de otimização de imagem da Vercel — ordem de grandeza conhecida,
**~4.700 imagens de origem distintas por mês** só do tráfego legítimo. A saída,
se apertar, é proxy próprio com URL assinada, não lista de hosts.

**O audit da `/news` foi lido, e desmentiu duas suposições.** O LCP **é** o hero
e ele **tem** `fetchpriority=high`; 65% do tempo é *Load Delay*. E o reflexo de
ligar AVIF está errado aqui: cada formato **dobra** as variantes por imagem, e
todo MISS paga o download da origem — que naquela imagem pesa **2,8 MB** para
virar 79 kB servidos. O que estava de fato superdimensionado era o `sizes`:
`66vw` num monitor de 2560 px pede 1.690 px para desenhar 790. Todo `sizes`
agora termina em largura fixa, e o hero usa **62vw**, medido nas duas pontas da
faixa fluida (634 px de 1024 · 800 px de 1280).

#### 10.1 — o Risco 3 da §32 não se materializou

Dos **52** client components: **44 são causa** (estado, evento ou API de
navegador), **6 são i18n** (o `useTranslations` do next-intl v3 é client-only) e
**2 são contágio estrutural**. Tirar o `'use client'` do `story-image` foi
tentado e **revertido**: o mesmo componente é consumido por cards client em toda
rota que tem hero, então a diretiva não tira nada do bundle e ainda duplica o
módulo entre os grafos — **+0,33 kB na `/news/[id]`**, medido nos dois sentidos.

#### 10.T — o gate de cobertura media um app só

O CI roda `pnpm turbo test:coverage` com piso de 70%, e o `@newranews/web` **não
tinha o script** — o passo media só a API, e o badge do README falava por um app
só. Eram 451 testes sem piso nenhum.

**Medido ao fixar: 72,35% stmts · 88,86% branch · 71,42% funcs.** O piso é o
mesmo 70 da API, mas **a folga aqui é fina e está escrito por quê**: lá o piso
ficou 24 pontos abaixo do medido, aqui pouco mais de um em `functions`. Onde
falta cobertura é sabido — `lib/queries.ts` mede 28% de funções, invólucros finos
de `useQuery` exercitados pelos testes de componente.

O maior buraco real foi preenchido: **`lib/auth.ts` media 41%** e é o caminho de
identidade. Agora 100%. Escrever esses testes esbarrou na armadilha que o
`CLAUDE.md` registra do lado da API, pela outra ponta: **no jsdom a assinatura
HS256 do `jose` lança**, o `catch` do callback engole, e toda asserção sobre o
caminho de falha passaria pelo motivo errado. Quem expôs foi a asserção de
caminho feliz — que é a mitigação que aquela nota prescreve.

#### Números

| | Antes | Depois |
|---|---|---|
| testes / suítes do web | 451 / 50 | **522 / 57** |
| cobertura do web no CI | **não medida** | 72,35% stmts, piso 70 |
| advisories de produção (`pnpm audit --prod`) | 83 | **36** |
| cabeçalhos de defesa no site | **0** | 6 |
| imagens da baseline / escuras | 43 / 6 | **51 / 15** |
| suítes em `tests/security/` | 0 | 3 |

**Total do monorepo: 1.250 testes** (728 API + 522 web).

#### Verificação pós-merge (24/08/2026, contra produção)

O ritual do `CLAUDE.md`, depois do merge do PR #133 e dos dois deploys.

**O deploy subiu, provado pelo que só existe na versão nova:** os seis
cabeçalhos na resposta da `vercel.app`, com o `connect-src` resolvido para
`https://newra-news-api.onrender.com` — o que também prova que a Vercel leu a
env no build.

| Verificação | Resultado |
|---|---|
| a 404 carrega CSS | **sim** — os dois chunks, inclusive o de 56 kB; status **404**; `ThemeInit` presente |
| hosts de imagem da cauda longa | **5 de 5 servem WebP real** — `p2.trrsf.com`, `estadao`, `oantagonista`, `glbimg`, `bbci` |
| violações de CSP na `/news` | **zero** |
| região de resultados | presente, `tabIndex=-1`, nome acessível `"6.441 notícias"` |
| `sizes` do hero em produção | `(max-width: 1280px) 62vw, 800px` |

**Lighthouse (run [32749923100](https://github.com/tavinholoco/newra-news/actions/runs/32749923100)), mediana de 3 execuções:**

| Rota | perf | antes | LCP | CLS | TBT | a11y · BP · SEO |
|---|---|---|---|---|---|---|
| `/pt-BR` | 92 | 92 | 2,94 s | 0,000 | 249 ms | 100 · 100 · 100 |
| `/pt-BR/news` | **94** | 93 | **2,82 s** | 0,000 | 175 ms | 100 · 100 · 100 |
| `/pt-BR/article` | 96 | 96 | 2,57 s | 0,002 | 123 ms | 100 · 100 · 100 |
| `/pt-BR/about` | 97 | 97 | 2,59 s | 0,000 | 76 ms | 100 · 100 · 100 |
| `/en` | **94** | 92 | 2,89 s | 0,000 | 150 ms | 100 · 100 · 100 |

**A `/news` foi de 3,2 s para 2,82 s de LCP** — é o efeito do `sizes` limitado, e
é o único número de performance que esta fase se propôs a mover.

**O `csp-xss` do Lighthouse passa (score 1) e best-practices fica em 100 nas
cinco rotas.** A CSP com `'unsafe-inline'` no `script-src` **não custa ponto** —
o que ela cobra é o que está escrito no aceite, não pontuação.

> **Um número para a Fase 13, medido aqui:** o critério de performance da §31 diz
> **"LCP alvo < 2,5 s"**, e **nenhuma das cinco rotas alcança** — a melhor é a
> `/article` com 2,57 s. É LCP de laboratório com throttling simulado, mais
> pessimista que campo, mas o critério não faz essa ressalva. A §31 Performance é
> da 12; o número já está aqui para ela não redescobrir.

**Baseline recapturada de produção:** 51 capturas, e o diff é exatamente o
esperado — **as quatro imagens da `not-found`** (a correção do CSS) e as quatro
da Home em 1440 (onde o `sizes` do hero mudou de variante). Nenhuma outra tela
se mexeu, que é o que a captura determinística promete.

#### Certificação de que a Fase 11 pode abrir

Rodado na `main`, depois do merge, em 24/08:

| Verificação | Resultado |
|---|---|
| `turbo lint typecheck test build --force --concurrency=1` | **12 tarefas, 0 falhas** |
| suítes | **54 API + 57 web** |
| `turbo test:coverage --force` | API **98,71%** · web **72,35%** — os dois com piso |
| `GET /api/health` | **200** |
| `GET /pt-BR` | **200**, com os seis cabeçalhos |
| gate do Lighthouse | **verde**, cinco rotas acima do piso |
| `origin/main` | PR #133 mergeado (`1a63757`) |

**1.250 testes verdes, build limpo, produção no ar. A Fase 11 abre sem dívida de
suíte herdada.**

**O inventário da §28 para a Fase 11 foi reconferido**, porque a regra da fase é
abrir com inventário fechado. Duas linhas tinham derivado e estão corrigidas no
plano: o BFF tem **6** rotas por `proxyToApi` (o plano dizia 5) e o
`Cache-Control` editorial cobre **4** rotas — `/api/home`, `/api/trending`,
`/api/news/facets` e `/api/news/:id/related` — e não 5. Conferido nas duas
pontas: as chamadas de `withEditorialCache` no código e o header em produção.

As demais premissas continuam valendo, e cada uma foi medida e não suposta:

| Premissa da §28 | Estado em 24/08 |
|---|---|
| nenhuma chamada `fetch` do web tem timeout | **confirmado** — zero `AbortSignal`/`AbortController` no `apps/web` |
| Playwright instalado, sem config e sem spec | **confirmado** — zero `playwright.config`, zero `*.spec.ts` |
| `SchemaMatchesSharedType` só numa rota | **confirmado** — só em `routes/events/schemas.ts` |
| dois enums `Category` | **confirmado** — `schema.prisma` e `packages/types/src/news.ts` |
| `render.yaml` não declara `AUTH_JWT_SECRET` nem `ADMIN_EMAILS` | **confirmado** |
| 12 eventos no catálogo de analytics | **confirmado** — os três `article_scroll_*` contam |
| 12 rotas de BFF | **confirmado** |

> **A Fase 10 deixa uma peça pronta para a 11.2.** O `ApiError` já separa "a API
> não respondeu" de "a API disse não" — o que falta ali é **quem decide em
> quanto tempo desistir**, que é o item de timeout. A metade difícil já está
> feita.

#### O que a Fase 11 vai cobrar daqui

- **A costura da sessão.** Quando o upsert falha, `token.id` cai no id do
  *provedor*, que não é o id da API — a sessão passa a apontar para um usuário
  que a API não conhece. O comportamento de hoje está **congelado em teste** para
  que a decisão da 11 seja mudança visível, e não descoberta.
- **O soft 404** e as advisories do `next` compartilham a mesma dívida: Next 15.
- **A `Reuters` devolve zero itens** — medido ao mapear as fontes. É configuração
  do `apps/api`, e a Fase 9 já fechou; entra como item de acervo para a 11.

---

### 36. V2.0 Fase 11 — Integração geral ✅ Concluída em 2026-08-24

> Branch `review/v2-integration`. Os oito eixos da §28 fechados, menos um item
> que depende de credencial de produção e passou para a 13.2. **Quinze achados**,
> e o padrão deles é o mesmo: **nenhum tem sintoma de erro** — a costura não
> quebra, ela combina errado e a tela continua desenhando. Mais **três medições
> que derrubaram suposições do próprio plano**, o que é tão produto de uma fase
> de revisão quanto correção.
>
> **1.250 testes em 111 suítes → 1.314 em 122**, mais **29 specs de E2E em 5
> arquivos, que antes eram zero**. Cobertura: API 98,71% → **98,72% stmts**;
> web 72,35% → **72,50% stmts**.

#### O inventário, reconferido na abertura

A regra da fase é abrir com inventário fechado, e ele foi conferido contra o
código antes de qualquer linha:

| Costura | §28 dizia | Medido em 24/08 |
|---|---|---|
| rotas de BFF | 12 | **12** ✓ (6 por `proxyToApi`, 14 call sites) |
| `Cache-Control` editorial | 4 | **4** ✓ |
| `AbortSignal` no web | zero | **zero** ✓ |
| Playwright | sem config, sem spec | **confirmado** ✓ |
| `SchemaMatchesSharedType` | só em `/events` | **confirmado** ✓ |
| `render.yaml` sem `AUTH_JWT_SECRET`/`ADMIN_EMAILS` | — | **confirmado** ✓ |
| eventos no catálogo | 12 | **12 declarados, 11 com call site** ⚠️ |

#### 11.3 — quem espera a API acordar? **hoje, ninguém** — e a suposição do plano caiu

A §11.3 mandava medir, não supor, e a medição desmentiu a premissa que o plano,
o `CLAUDE.md` e o workflow do Lighthouse carregavam desde a Fase 8:

| Medição (24/08) | Resultado |
|---|---|
| `uptime` do `/api/health` às 20:14:46Z | 3.146 s |
| `uptime` às 20:46:07Z, **17 min sem uma requisição minha** | 5.024 s |
| delta de `uptime` × janela de relógio | **1.878 s × 1.881 s — processo contínuo** |
| tempo da primeira resposta depois da ociosidade | **0,29 s** (cold start seria ~4,9 s) |

**A API não hibernou.** O `keep-alive` documentado no `docs/setup.md` §9 —
UptimeRobot batendo em `GET /api/health` a cada 5 min — está de pé e funciona.
O plano free do Render continua hibernando com ~15 min sem tráfego; o que não
acontece é o tráfego acabar.

**O que isso muda, e o que não muda.** Não muda nada do que a fase corrigiu: o
prazo de 8 s continua certo (hibernação é *uma* causa de pendurar, não a única,
e um keep-alive num serviço de terceiro em plano gratuito não é garantia — ele
já falhou antes, que é como a Fase 8 mediu os 4,9 s), e o aquecimento do
workflow do Lighthouse é barato demais para tirar. O que muda é a **explicação
preguiçosa**: de agora em diante, "deve ser a API dormindo" precisa de sonda
antes de virar conclusão. É a mesma lição que a `/news` ensinou no gate do
Lighthouse, pelo outro lado.

#### 11.3 — `revalidate = 3600` estava nas duas telas de leitura e não fazia nada

**O achado de maior alcance da fase, e ele estava escrito à vista de todos.** A
§11.3 mandava medir *quem espera a API acordar* em vez de supor. A medição:

| Rota | `x-vercel-cache` | `Cache-Control` da resposta |
|---|---|---|
| `/pt-BR` | `HIT`, `Age: 1491` | `public, max-age=0, must-revalidate` |
| `/pt-BR/news` | `PRERENDER` | idem |
| `/pt-BR/news/[id]` | **`MISS` nas três tentativas** | `private, no-cache, no-store` |

As duas telas de leitura declaravam `export const revalidate = 3600` e **não
eram guardadas em lugar nenhum**. A causa é uma regra do Next 14 que não aparece
em erro nenhum: rota com segmento dinâmico e **sem `generateStaticParams`** é
marcada `ƒ` no build — renderizada a cada requisição —, e o `revalidate` do
arquivo passa a valer só para o cache de dados, nunca para o HTML. **A tabela do
build dizia `ƒ` desde sempre**, e ninguém a leu como contradição com a linha do
topo do arquivo.

O custo caía sobre a página **que se compartilha**: quem chega de busca ou de
rede social chega num detalhe, e era a única rota do produto sem cache nenhum —
toda visita pagava um render de função inteiro, e toda visita cujo cache de
dados tivesse expirado pagava também a API acordar. `generateStaticParams`
vazio vira as duas para `●`. Guarda em `tests/lib/rendering-mode.test.ts`, que
liga a declaração ao efeito porque eles moram em lugares diferentes.

**E a outra proposta do próprio plano caiu, também por medição.** `Cache-Control`
na `/api/news` teria acrescentado um cabeçalho que ninguém lê: a `/api/home` já
carrega a política e o Cloudflare que fica na frente do Render responde
`cf-cache-status: DYNAMIC`. JSON não é cacheável ali por padrão e aquelas regras
são do Render; o cache de dados do Next decide por `next.revalidate` e ignora o
cabeçalho; o navegador lê `max-age`, que `s-maxage` não é. As quatro rotas
existentes ficam — a política está certa e custa zero — mas **o cache hit rate
da §26 foi riscado, com a medição no lugar da promessa**.

#### 11.2 — ninguém tinha decidido em quanto tempo desistir

Nenhuma chamada `fetch` do web tinha prazo. Some ao plano free do Render, que
hiberna com ~15 min sem tráfego: uma API dormindo segurava a função da Vercel
até a plataforma matá-la, e o leitor via **uma página que nunca responde** — que
nenhuma tela sabe desenhar, porque não é um estado, é a ausência de um.

A metade difícil já estava feita na Fase 10: o `ApiError` separa "a API não
respondeu" de "a API disse não", e prazo estourado cai no primeiro caso.

Os números estão em `lib/timeouts.ts` e os dois são limitados por medição.
**8 s** para a perna servidor→API fica acima do cold start de **4,9 s** que a
auditoria da Fase 8 mediu e abaixo do teto de **10 s** da função no plano Hobby
— um prazo menor trocaria uma espera por uma falha, que é pior. **12 s** para a
perna navegador→BFF é maior de propósito: assim quem desiste primeiro é sempre o
de dentro, e o BFF ainda está vivo para devolver um status em vez de uma
requisição abortada.

> **Passar `signal` é seguro nesta versão, e foi conferido, não suposto.** O
> `patch-fetch.js` do `next@14.2.35` repassa o `signal` ao fetch de origem e **o
> remove quando a chamada é revalidação em segundo plano**. O prazo vale para a
> requisição que alguém está esperando, nunca para a regeneração atrás dela.
> Reconferir ao subir para o Next 15.

**Três rotas de admin tinham cada uma a sua cópia do proxy** — mesma leitura de
sessão, mesma checagem de papel, mesma assinatura, mesmo repasse — e as cópias
já divergiam: elas declaravam `cache: 'no-store'` e o `api-proxy.ts` não, para
dado igualmente por-usuário. Quatro implementações de uma decisão é onde a
costura racha, e é por isso que o prazo, o id de requisição e o formato do corpo
de erro precisariam ser escritos quatro vezes. Passaram a usar `proxyToApi` com
`requireRole`. Junto: o proxy devolvia `NextResponse.json(null)` em resposta
não-JSON — status certo, corpo vazio, nada que uma tela soubesse dizer.

#### 11.1 — a guarda de contrato saiu de uma rota para todas

`packages/types` é a fonte única, e **uma rota só** tinha guarda ligando os dois
lados. A deriva já custou um dia de produção na Fase 5: o serviço carregava os
campos de auditoria e as ~15 fontes, o schema de resposta era o da V1, e o
`fastify-type-provider-zod` serializa pelo schema — o dado ia do banco para o
lixo na saída, com a `docs/api.md` descrevendo o comportamento certo.

`utils/contract.ts` traz `assertContract`, uma linha por resposta, ao lado do
schema que ela protege. A conferência é **bidirecional**: só uma direção
deixaria passar campo que o tipo declara e o schema nunca produz, que é
exatamente aquele defeito.

`Widen` existe para uma diferença que é real e **não** é deriva: o `Category`
compartilhado é `enum` nominal, as rotas usam `z.enum([...])` e o Prisma tem um
terceiro. Normalizar enum de string para os seus literais mantém a guarda
honesta sem espalhar a ponte entre os dois enums — ela continua onde sempre
esteve, no `editorial.mapper`, e **agora há teste dizendo isso**.

`POST /api/auth/upsert` — a rota pela qual **todo usuário é criado** — era o
único contrato que o web lia por uma forma escrita à mão dentro do callback.
Ganhou `AuthUpsertResult` em `packages/types`, usado nos dois lados.

A guarda exaustiva é `tests/routes/shared-type-contract.test.ts`, no formato que
a Fase 9 firmou: enumera as respostas de sucesso que o roteador declara e exige,
para cada uma, ou a asserção ou uma linha na lista de exceções com o motivo.

#### 11.6 — a sessão apontava para um usuário que a API não conhece

Item que a Fase 10 congelou em teste para que a decisão da 11 fosse mudança
visível. Quando o upsert do sign-in falhava, sobravam dois estados ruins:

- **falha de rede ou resposta não-ok** → `token.id` indefinido, a pessoa parecia
  logada e toda ação de conta devolvia 401 pelo BFF, **por trinta dias**;
- **200 sem `data`** → `token.id` caía no id do **provedor**, e esse é o caro: o
  BFF assinava um JWT com um `sub` que não existe no banco, `GET /api/account`
  devolvia 404 e **salvar uma matéria estourava a chave estrangeira** — 500 numa
  tela que dizia estar logada.

O id do provedor nunca é gravado, e o upsert é **retentado enquanto a API não
confirmar** — não num job, e sim na próxima leitura de sessão, que é exatamente
quando o dado passa a fazer falta. Com um intervalo de cinco minutos, uma API
fora do ar não acrescenta uma chamada por requisição: acrescenta uma a cada
cinco minutos, e a sessão se conserta sozinha na primeira que passar.
`Session['user']['id']` virou opcional, porque o estado é real.

**As três portas do papel ADMIN.** A página esconde a tela, o BFF recusa antes
de assinar, a API recusa o token — e é profundidade, não redundância: quem tiver
o `AUTH_JWT_SECRET` pula as duas primeiras. A terceira tinha quatro cópias
inline do mesmo `if`, e virou um `requireAdmin`.

#### 11.T — o smoke E2E existe, e a primeira execução achou o que ela existe para achar

`@playwright/test` estava no `devDependencies` **sem config e sem uma única
spec**. Agora são **29 specs em 5 arquivos**, rodando **contra produção** — a
decisão que o eixo inteiro sustenta, porque três dos quatro defeitos mais caros
deste projeto já estavam no ar, e há uma classe que só existe lá: os deploys da
Vercel e do Render disparam juntos e **não terminam juntos**.

**E a primeira execução reprovou três specs, corretamente.** Anônimo em
`/pt-BR/favorites` respondia **200 com
`<meta http-equiv="refresh" content="1;url=/signin?…">`**, e não 307. O
`redirect()` de um server component resolve depois de a resposta começar a ser
transmitida — o `loading.tsx` do segmento de idioma despacha a casca na hora — e
o Next cai naquela tag: **um segundo** olhando o esqueleto, o status errado, e um
salto a mais porque o alvo não levava prefixo de idioma.

O middleware passou a decidir **antes de renderizar**, e ele é deliberadamente
burro: pergunta só se **existe** cookie de sessão, nunca se é válido. Validar ali
exigiria o `NEXTAUTH_SECRET` no runtime de borda, e o modo de falha — variável
ausente, `getToken` nulo, **todo mundo deslogado** — é muito pior que o meta
refresh. Cookie presente e inválido continua caindo no guard da página, que é e
sempre foi a autoridade.

Duas coisas que o smoke **deliberadamente não faz**, com o motivo escrito: não
inscreve ninguém na newsletter (seria um `Subscriber` de verdade, contado pela
tela de métricas e com e-mail no dia seguinte, sem como desfazer sem o token), e
não dispara rollback ao reprovar — reverter deploy sozinho exige distinguir "o
deploy quebrou" de "a API estava dormindo", e este projeto já cometeu o erro
oposto com o gate do Lighthouse medindo cold start. Rollback é decisão da §13.6,
com número atrás.

**Os fluxos com login são pulados sem segredo, e o pulo é barulhento** — um passo
do workflow imprime quais correram. Ligá-los põe o `NEXTAUTH_SECRET` de produção
no runner do CI, e essa é decisão de quem é dono do segredo, não do teste;
`e2e/support/session.ts` documenta o que custa e quais são os quatro segredos.

#### 11.5 — o balde de ingestão é um só para todos os leitores

A Fase 9 mediu que o balde de rate limit era um só para a internet inteira e
consertou com `trustProxy: 1`. Esta fase mediu **o caminho que sobrou**, que é
justamente o que carrega o tráfego: navegador → BFF do Next → API. O IP que
chega na API é o da função da Vercel.

| Medição (24/08) | Resultado |
|---|---|
| 3 requisições **diretas** na API | consumiram o meu balde (`remaining` 29, 28, 27) |
| 3 requisições **pelo BFF** | **não tocaram** nele — balde distinto |
| 45 pelo BFF em **12 segundos** | **10 × 400 e 35 × 429** |

Uma máquina esgota o teto de ingestão do site inteiro em doze segundos. **O
número fica em 30**, e não por folga: com lote de 20, o teto já permite 600
eventos/min, o que alcança as **200.000 linhas** da dívida de agregação da
`/metrics/product` em ~5h30 — dobrá-lo corta esse prazo pela metade e não evita
nada. Quem limita o estrago é o lote e a retenção de 90 dias. Do lado legítimo,
~2 requisições por pageview fazem deste teto ~15 pageviews/min, quinze vezes o
pico plausível do marco de ~550 pageviews/dia.

**A perda seria silenciosa** — 429 num `sendBeacon` não tem retorno que o cliente
leia —, então o gatilho precisa ser observável, e é: `GET /api/metrics/http`
conta por rota e classe de status desde a Fase 9. **429 em `POST /api/events` é
a medida do que está sendo perdido.**

**A cadeia foi provada ponta a ponta:** um lote pelo `POST /api/events` do Next
devolveu `201 { data: { accepted: 1 } }`, e `accepted` é a contagem do
`createMany` — navegador, BFF, API, Postgres, com linha na ponta.

**E `newsletter-landing` era um valor do vocabulário que nunca tinha sido
emitido.** O `NewsletterCta` fixava `origin='article-cta'`, inclusive dentro da
`/newsletter` — a página cuja razão de existir é converter. Toda inscrição vinda
dali entrava na conta do CTA de fim de matéria, e o `origin` existe justamente
para não somar dois canais num número só.

#### 11.S — o mapa de confiança, e um log que guardava e-mail

O mapa está **no código**, no plugin de CORS, que é a fronteira que o torna
verdadeiro ou falso. Três das quatro linhas são configuração; a quarta era pura
convenção — *navegador → API direto: sem autenticação, e mutação nunca vem por
aqui* — e é dela que depende a lista de métodos do CORS.
`tests/lib/trust-boundary.test.ts` a escreve como regra: o segredo compartilhado
tem três módulos nominais, o cliente do navegador para a API só usa GET e POST, e
toda mutação atravessa o BFF same-origin.

**A varredura de LGPD achou um, e é do tipo que se esconde num caminho de
falha.** `sendEmailWithResend` colava os 200 primeiros caracteres do corpo de
erro do Resend na exceção; `sendDailyNewsletter` guardava a primeira dessas
mensagens em `NewsletterLog.error`. Em falha de destinatário o Resend **ecoa o
endereço** — então o e-mail de um assinante podia acabar numa coluna que:

- **ninguém lê** (nenhuma rota, nenhuma tela, nenhum job);
- **o cleanup não expurga** (ele cobre `News`, `PipelineLog`, `Article` e
  `ProductEvent`);
- **sobrevive ao cancelamento da inscrição**, porque cancelar mexe no
  `Subscriber` e em log nenhum.

Jogar o corpo fora foi descartado: "Resend API error 422" sozinho não separa
domínio não verificado de destinatário inválido, e é isso que alguém quer saber
às sete da manhã. `utils/redact.ts` mantém a frase e tira o endereço.

**A rota de eventos continua anônima, e agora algo diz isso.** O risco não é
ataque, é deriva: um `userId` acrescentado "para melhorar a métrica" muda a
natureza jurídica da tabela inteira. As duas pontas ganharam guarda — o BFF
repassa só um `content-type` (nem o cookie, nem o IP encaminhado, nem o agente),
e o schema da API descarta qualquer campo de identidade que alguém anexe.

**Rotação do segredo compartilhado** virou runbook em `docs/setup.md` §9.1, com a
parte que importa: não há como rotacionar um segredo compartilhado sem janela, e
o procedimento **escolhe onde a janela cai**. API primeiro, porque o sintoma é
alto — 401 nas telas de conta. Web primeiro faria o upsert do sign-in falhar em
silêncio, e como esta fase o retenta a cada cinco minutos, a falha ficaria
escondida atrás da retentativa.

#### 11.7 — o blueprint não declarava o que a API precisa

`render.yaml` declarava quinze variáveis e **não declarava `AUTH_JWT_SECRET` nem
`ADMIN_EMAILS`**. As duas estão configuradas à mão no painel do Render desde
16/08 — foi assim que o login de produção passou a funcionar —, então o serviço
atual funciona. Recriado a partir do blueprint, ele sobe com health check verde e
**toda rota de conta em 401**, porque `verifyAuthJwt` falha fechado.

O `zod` não protege contra isso: `AUTH_JWT_SECRET` é `.optional()` e tem de ser,
senão a API não sobe em desenvolvimento. Então o critério da guarda não é
"obrigatória", é **declarada** — `tests/build/env-parity.test.ts` enumera as
chaves do schema e exige cada uma no blueprint ou com motivo escrito (`PORT` e
`HOST`, as duas da plataforma). Leitura estática, porque importar
`src/config/env` executaria o `process.exit(1)` de carga do módulo dentro do
processo de teste.

#### O acervo: a `Reuters` não era URL errada

O item que a Fase 10 entregou como "acervo para a 11". `feeds.reuters.com`
responde **NXDOMAIN** — a Reuters desligou os feeds RSS públicos e não há
substituto. A fonte saiu.

O que importa mais que a fonte morta é **por que ela sobreviveu**: o
`Promise.allSettled` do `fetchFromRss` está certo — um feed fora do ar não pode
derrubar a coleta do dia — mas descarta a rejeição sem rastro. Toda execução do
pipeline gastava uma resolução de DNS fadada a falhar e nada dizia. Fonte que
rejeita ou devolve zero passou a avisar por nome. **Não virou teste de rede**:
uma suíte que bate nos treze feeds reprova no dia em que um publisher espirrar, e
gate que falha por motivo alheio é gate que se aprende a ignorar.

E a mesma ausência que esta fase achou no web: `fetchFeedXml` não tinha timeout.
O provider de e-mail tem 15 s desde que existe; o de feed não tinha nenhum.

#### A revisão do próprio código, que achou mais três

- **O `x-request-id` só viajava para dentro.** Repassar o cabeçalho de entrada
  não liga nada — quem chama o BFF é o navegador, e navegador não manda esse
  cabeçalho. A API gera o dela e a ecoa desde a Fase 9, mas o proxy montava uma
  resposta nova e o id morria ali. Agora ele volta ao chamador, que é a metade
  que faz a outra valer.
- **Um teste que provaria a metade errada de uma porta.** O caso "leitor comum
  barrado no BFF de admin" usava a fixture `request` do Playwright, que é um
  contexto de rede próprio e **não compartilha cookie** com o `BrowserContext`:
  a sessão forjada não chegava nela, e o teste passaria com 401 provando "não sei
  quem você é" onde o ponto é provar "sei, e não pode".
- **Um achado de segurança sem a guarda.** `redactEmails` foi escrito e nada o
  testava, o que quebra a regra da §28. `tests/security/pii-in-logs.test.ts`
  fecha, e a primeira execução dele falhou **pelo motivo errado** — com
  `RESEND_API_KEY` vazio o provider abortava antes do `fetch` — que é a
  armadilha de `env` na carga do módulo já catalogada. A asserção de caminho
  feliz foi quem a expôs.

#### Três vezes a mesma armadilha, e vale registrar

**Guarda estática que lê comentário como código.** Aconteceu três vezes nesta
fase, nas duas direções: um `201` dentro de prosa contado como declaração de
rota; um `assertContract` **comentado** contando como asserção presente (a
guarda passou verde exatamente sobre o defeito que existe para achar); e um
`proxyToApi` citado num JSDoc que dizia *não* usá-lo, reprovando o que estava
certo. E uma quarta parenta: um literal de vocabulário vivo dentro de um
`Extract<...>` numa `interface`, contado como emissão.

A regra: **guarda que varre fonte tira comentário e declaração de tipo antes de
qualquer regex** — e só se descobre isso insistindo em ver a guarda **falhar**.

#### Números

| | Antes | Depois |
|---|---|---|
| testes / suítes da API | 728 / 54 | **756 / 59** |
| testes / suítes do web | 522 / 57 | **558 / 63** |
| **total do monorepo** | **1.250 / 111** | **1.314 / 122** |
| specs de E2E | **0** | **29 em 5 arquivos** |
| cobertura da API (stmts) | 98,71% | **98,72%** |
| cobertura do web (stmts) | 72,35% | **72,50%** |
| workflows | 4 | **5** (`smoke.yml`) |

#### O que a Fase 13 vai cobrar daqui

- **A primeira leitura honesta da tela de métricas** (11.5) é o único item que
  não fechou: exige credencial de admin de produção. Tudo que a prepara está
  feito — a cadeia provada, o balde medido, e o gatilho de subcontagem
  observável em `/api/metrics/http`.
- **Os fluxos autenticados do smoke** entram no dia em que os quatro segredos
  forem configurados. Sem eles, 6 dos 29 specs ficam pulados — e o pulo aparece.
- **Rollback pós-deploy** (§13.6): o smoke falha e avisa; reverter sozinho é
  decisão com número atrás, e hoje não há execução nenhuma que a justifique.
- **A dívida do Next 15 ganhou um terceiro morador.** Além das 8 advisories
  *high* e do soft 404, o meta refresh do `redirect()` em rota com `loading.tsx`
  é da mesma família — o atalho do middleware cobre o caso comum, e o caso raro
  (cookie presente e inválido) continua pagando o segundo.
- **`NewsletterLog` não tem retenção.** Uma linha por dia, e sem PII depois desta
  fase — mas é a única tabela do produto fora do expurgo. **Gatilho:** a primeira
  coluna com texto livre que voltar a ser gravada ali.

---

### 37. Fechamento da Fase 11 — verificação pós-merge e a auditoria antes da última fase ✅ 2026-08-24

> Branch `chore/v2-close-phase-11`. O ritual completo contra produção depois do
> merge do PR #135, mais a varredura que a Fase 13 herda: **o que ainda falta
> para o projeto estar 100% até aqui**, separado do que é escopo da própria 12.

#### O ritual, com o terceiro passo estreando

**1. Smoke E2E — rodou sozinho no merge, e é a primeira vez.** O workflow
disparou no push da `main`, esperou os 7 min dos dois deploys e sondou as duas
metades antes de medir (web 200 em 1,35 s; API 200 em 0,16 s e 0,07 s na
segunda). **23 specs passaram, 6 pulados**, e o passo "Which flows will run"
imprimiu o motivo do pulo, como manda o desenho.

**E os três specs que estavam vermelhos ficaram verdes** — o que é a prova de
que a correção do middleware chegou ao ar:

```
✓ 12 anônimo › é mandado ao sign-in em /pt-BR/favorites (1.4s)
✓ 13 anônimo › é mandado ao sign-in em /pt-BR/account (507ms)
✓ 14 anônimo › é mandado ao sign-in em /pt-BR/admin (499ms)
```

**2. As sondas de produção**, uma por achado da fase:

| Sonda | Antes | Depois |
|---|---|---|
| `/pt-BR/news/[id]`, três requisições | `MISS` · `private, no-cache, no-store` | **`HIT` · `Age: 215` · `public, max-age=0, must-revalidate`** |
| anônimo em `/pt-BR/favorites` | 200 + `<meta refresh>` de 1 s | **307 → `/pt-BR/signin?callbackUrl=%2Fpt-BR%2Ffavorites`** |
| anônimo em `/en/account` | idem, sem prefixo de idioma | **307 → `/en/signin?...`** |
| `__next-page-redirect` no HTML | presente | **zero ocorrências** |
| `GET /api/account` sem sessão | — | **401 `{"error":"Unauthorized"}`** |
| `POST /api/events` anônimo | — | **400** (schema recusa o lote vazio; não 401) |
| cabeçalhos de defesa na Home | 6 | **6** (sem regressão da Fase 10) |
| `x-request-id` de entrada na API | — | **ecoado** |
| 9 rotas públicas + 6 rotas de metadata | — | **todas 200; `/rota-que-nao-existe` → 404** |

**3. Baseline visual: 51 capturas, e nenhuma imagem mudou.** Só o `capturedAt`
do manifesto. É exatamente o que se esperava — as correções da 11 foram todas de
costura (prazo, cache, contrato, sessão, segurança) e nenhuma tem pixel. A
captura determinística cumprindo a promessa dela.

**4. Lighthouse — e aqui o ritual achou um buraco no próprio gate.**

O gate media **cinco rotas, e nenhuma era de detalhe**. O motivo estava escrito
no workflow e era metade certo: uma URL **fixa** para `/news/[id]` ou
`/article/[date]` apodrece — o cleanup remove a notícia aos 30 dias e a data do
briefing muda todo dia. Mas a conclusão não seguia da premissa: o problema é a
URL fixa, não a rota ser imensurável, e o workflow já falava com a API para
aquecer.

Ficar de fora custava caro. São **as duas páginas por onde se chega ao site**
vindo de busca ou de rede social, as duas mais pesadas em first-load JS
(166–167 kB), e as duas cuja renderização a Fase 11 mudou de `ƒ` para `●` — uma
correção de performance que o gate não conseguia ver.

Com o passo de resolução, **sete rotas, medianas de 3 execuções**:

| Rota | execuções | mediana | LCP |
|---|---|---|---|
| `/pt-BR` | 66, 94, 96 | **94** | 2,85 s |
| `/pt-BR/news` | 88, 92, 95 | **92** | 2,84 s |
| `/pt-BR/article` | 96, 96, 96 | **96** | 2,77 s |
| `/pt-BR/about` | 97, 97, 97 | **97** | 2,61 s |
| `/en` | 94, 95, 96 | **95** | 2,90 s |
| **`/pt-BR/news/<id>`** | 96, 97, 98 | **97** | **2,61 s** |
| **`/pt-BR/article/2026-08-24`** | 96, 97, 98 | **97** | **2,42 s** |

**As duas de detalhe são as melhores rotas do produto**, e o briefing tem **o
único LCP abaixo de 2,5 s do conjunto** — que é o alvo da §31, alcançado pela
primeira vez por alguma rota, e invisível até agora só porque o gate não olhava.
Antes da correção da 11 elas seriam as piores: render de função a cada
requisição.

> **A tabela impressa quase me enganou de novo.** O passo "Print scores" mostrou
> a `/pt-BR/article` em **92** e eu registrei "caiu 4 pontos" antes de conferir:
> as três execuções foram `[96, 96, 96]`, mediana **96**. A tabela imprime a
> execução *representativa*, o gate confere a mediana, e são números diferentes
> — exatamente o que o item 34 documentou. Está no `CLAUDE.md` agora, no
> imperativo.

#### A auditoria: o que falta para estar 100% até aqui

A pergunta é a de antes da última fase — **o que é dívida das fases 0–11**,
separado do que a 12 já tem no próprio inventário.

**O que estava faltando e foi corrigido aqui:**

| Achado | O que era |
|---|---|
| o gate do Lighthouse não media as duas telas de detalhe | corrigido acima |
| a seção **"Fase Atual"** do `progress.md` estava **duas fases atrás** | ela abria com "Fase 5 — Polish e Portfólio" e terminava no replanejamento de 23/08, sem 10 nem 11. Ganhou uma linha de estado no topo e as duas entradas que faltavam — e um aviso de que a seção é **log de anexação**, não ordem cronológica |
| checkbox de `"somente salvos"` aberto na Fase 4 | estava certo quando escrito (apontava para a 6), a 6 entregou e ninguém voltou para marcar |

**O que continua aberto, e é dívida real das fases anteriores:**

1. **O diagrama ER documenta 3 entidades e o schema tem 12.** `ARTICLE`,
   `CATEGORY` e `NEWS`; faltam `User`, `Favorite`, `UserPreference`,
   `Subscriber`, `NewsletterLog`, `ProductEvent`, `BriefingSource`,
   `PipelineEvent`, `PipelineLog` e `DailyMetric` — **nove de doze**. Os quatro
   `.mermaid` são de 15/08, antes da V2 inteira.
2. **Os screenshots do README são de 15/08 — da V1.** O site foi inteiramente
   redesenhado a partir de 20/08. Quem abre o repositório vê um produto que não
   existe mais. (A baseline de produção com 51 capturas já está versionada em
   `docs/v2/baseline-v2/` — a matéria-prima existe.)
3. **`docs/presentation.md` é de 16/08** — a peça de portfólio descreve a V1.
4. **A newsletter não entrega para assinante real.** O domínio próprio nunca foi
   verificado no Resend, então o envio funciona apenas para o e-mail da conta
   (item 11 do plano de ação registra isso desde 16/08). O produto tem
   inscrição, cancelamento, estágio no pipeline e tela — e **não envia**.
5. **`GET /api/trending` etapa 2** (`+ cliques × 0,5 + shares × 3`) esperava a
   camada de analytics. **Ela existe desde a Fase 8** — o gatilho disparou e
   ninguém percebeu, porque o item ficou registrado dentro de um item histórico.
6. **Zero tags no repositório e nenhum `CHANGELOG.md`.** O `CONTRIBUTING.md`
   existe.
7. **O controle de opt-out de analytics na interface** — item aberto desde a
   Fase 8, hoje o único opt-out é o sinal do navegador (DNT/GPC).

**O que NÃO está faltando, e vale dizer para não virar susto na 12:**

- **zero `TODO`/`FIXME`/`HACK`** em todo o código de produção dos dois apps e
  dos pacotes;
- **`docs/api.md` não pode derivar** — a guarda `api-docs-drift` enumera o
  roteador e exige linha por rota;
- **`docs/setup.md` está de 24/08** e ganhou o runbook de rotação do segredo;
- **as 9 rotas públicas e as 6 rotas de metadata respondem 200**, e endereço
  errado responde **404** (não soft 404 — esse é só o `notFound()` interno, que
  tem `noindex` com guarda);
- **advisories de produção: 36**, o mesmo número com que a Fase 10 fechou —
  nenhuma regressão, e o aceite de risco das *high* está escrito no item 35;
- **1.314 testes em 122 suítes + 29 specs de E2E**, todos verdes.

#### Números da verificação

| Verificação | Resultado |
|---|---|
| `turbo lint typecheck test build --force` | **12 tarefas, 0 falhas** |
| CI do merge na `main` | **verde** (Lint, Test, Build, Gitleaks) |
| Smoke E2E pós-deploy | **23 passaram, 6 pulados, 0 falharam** |
| gate do Lighthouse, 7 rotas | **verde**, mediana mínima 92 |
| baseline visual | **51 capturas, 0 imagens alteradas** |
| `GET /api/health` | **200** |

---

### 38. V2.0 Fase 12 — Refinamento visual e de leitura ✅ Concluída em 2026-08-25

> Branch `refine/v2-visual-reading`. Fase nova, aberta entre a 11 e o release —
> a antiga Fase 12 virou a **13**. O plano foi emendado na §28 ("As cinco fases
> finais") e o motivo cabe numa frase: **as três revisões olharam camadas, e
> nenhuma olhou uma tela com dado de produção dentro.**

#### Por que ela existe

As Fases 9, 10 e 11 acharam 15, 14 e 15 defeitos, e **nenhum** deles era:

| O que a pessoa via | Alcance |
|---|---|
| as abas de `/account` desenhadas umas por cima das outras | toda a área de conta |
| `/admin` sem link nenhum em tela ≥ 768 px | desde a Fase 3 |
| a tag `<img>` inteira, `srcset` e tudo, impressa como texto | **63,7% do acervo** |
| o rótulo "Trecho" sobre uma caixa vazia | **23,2%** |
| a palavra `null` como subtítulo | 158 notícias |
| `**asteriscos**` no meio da frase | **60% dos briefings** |
| um retângulo laranja com um "N" a cada quatro células | **25,5% do acervo** |

**Nenhum tem sintoma de código.** Build verde, 1.314 testes verdes, Lighthouse
verde, smoke verde. Só aparecem para quem abre a tela e lê.

#### Os sete achados

**1. As abas da conta colapsavam para 33 px, e a causa era um nome de token.**

No Tailwind v4, `--spacing-<nome>` gera o eixo de espaço inteiro, e
`inline-<valor>` ali é `inline-size`. Com `--spacing-block` no `@theme`, a folha
ganha **dois** `.inline-block` — o de display, do core, e o de `inline-size`,
do token. Mesma especificidade, vence o último. `clamp(1.5rem, 1.25rem + 1vw,
2.5rem)` a 1280 px dá **32,80 px**, o número medido na tela.

Provado medindo a mesma marcação com `style` inline em vez da classe: **119 px
contra 33**. Corrigido com `inline-flex` + `shrink-0`, e a guarda **deriva dos
tokens** — `--spacing-flex` amanhã põe `inline-flex` na lista sozinho.

> **A primeira versão da guarda passou verde sobre o defeito.** Montava o padrão
> numa template literal onde `\\s` virou `\s`, que não é classe de espaço — é a
> letra `s`. É a **quinta** vez que uma guarda estática deste projeto falha por
> análise de texto (quatro na Fase 11). A saída foi parar de montar regex: ela
> parte a fonte em palavras.

**2. `/admin` não tinha link em desktop desde o masthead de três linhas.**

A V1 tinha uma `Navbar` responsiva só, que montava os links da sessão — então
apareciam nos dois tamanhos. A §10 partiu a barra em `Masthead` (lista estática)
e `MobileNav` (com sessão), e **os links de sessão foram só para o segundo**. A
rota respondia 200, a suíte estava verde, e o único jeito de achar era procurar
o link e não encontrar.

`sessionNavLinks` passa a ser a lista única das duas cascas, e o painel entra na
**top-bar** — linha 1 é informação de sistema, e ADMIN não é editoria. Guarda de
paridade: rota de sessão nova entra sozinha e reprova se cair em um lado só.

**3. As métricas já estavam sob o guard de admin; o que faltava era serem parte
do painel.**

`/admin/metrics` exige sessão com role ADMIN desde que a página se mudou para
lá. Mas a `/admin` tinha um link no canto do título, a `/admin/metrics` tinha
uma seta de voltar, e as duas eram **contêineres diferentes** (`max-w-5xl` ×
`max-w-7xl`) — a largura da página mudava ao trocar de tela. Viraram abas de uma
casca só, no layout do segmento, ao lado do guard.

**4. O corpo que vem do feed nunca passou por higiene nenhuma.**

Medido contra as 6.669 linhas de produção:

| Defeito | Antes | Depois |
|---|---|---|
| tag HTML no corpo | **63,7%** | **0%** |
| corpo abrindo com `<img>` | **51,9%** | **0%** |
| "Trecho" com corpo vazio | **23,2%** | **0%** |
| aviso de paywall no texto | 7,3% | **0%** |
| rodapé de WordPress | 5,5% | **0%** |
| a palavra `null` como texto | 158 | **0** |
| dek acima de 320 caracteres | **60,7%** | **0%** |
| sem imagem | 27,1% | **25,5%** |

**E o dek não era um dek:** mediana de **594** caracteres, p90 de 5.613,
**máximo de 33.073** — metade do acervo usava o campo de subtítulo para guardar
a matéria inteira, e a tela imprime o dek num parágrafo **sem clamp**. Depois:
p50 **111**, p90 281, máximo 320.

> **A primeira versão da correção teria destruído a matéria de metade do
> acervo.** A regra ingênua — "corpo igual ao dek vira `null`" — descartava
> **5.635 corpos**, mediana de 1.080 caracteres, máximo de 33.073. Certa sobre a
> TechCrunch (mesma frase única nos dois campos) e catastrófica sobre G1, Folha,
> Valor, BBC e Trivela (**a matéria inteira nos dois**).
>
> O erro era de premissa: quando os dois campos carregam o mesmo texto longo,
> aquele texto é o **corpo**, e o dek é a abertura dele. Não havia corpo
> repetido para descartar — havia uma matéria no campo errado.
>
> **Só um ensaio contra produção pegou isso.** Um teste de unidade sobre caso
> inventado passaria nas duas versões.

Duas propriedades foram **verificadas contra o acervo inteiro**, não
argumentadas: **nada perde texto** (as 196 linhas que encolhem perdem só
rodapé, paywall e tag) e **a passada é idempotente** (zero linhas mudam na
segunda), que é o que a etapa 8.5 exige para rodar todo dia.

A varredura da 8.5 deixou de ser restrita às fontes do classificador — o filtro
protegia a **categoria**, e o HTML cru estava justamente nas fontes de categoria
fixa que ele excluía. A reclassificação mantém o recorte antigo, dentro do laço.
**107 fotos** foram recuperadas de dentro do corpo HTML (InfoMoney), o que
derruba o acervo sem foto de 27,1% para 25,5%.

**5. A tela de leitura mentia sobre o que tinha para ler.**

Imprimia marcação como texto (o React escapa o que recebe); rotulava "Trecho"
sobre nada; e mostrava o dek duas vezes quando ele era prefixo do corpo. O corte
do prefixo só acontece quando o dek termina em fronteira de frase — um dek que
para no meio de uma oração é resumo, e tirá-lo deixaria a matéria abrindo por
"com um panorama complexo".

**6. A medição do renderizador do briefing tinha vencido.**

A nota do `article-body` dizia que o corpo só usava `###`, sem negrito nem
listas. Contados os 89 briefings retidos:

| Sintaxe | Briefings | O que aparecia |
|---|---|---|
| `**negrito**` | **53 (60%)** | os asteriscos |
| `###` | 37 (42%) | subtítulo — funcionava |
| `##` | 26 (29%) | subtítulo, **no mesmo nível do `###`** |
| `---` | 18 (20%) | um parágrafo com três traços |
| `- item` | 7 (8%) | um parágrafo com hífen |
| `*ênfase*` | 3 (3%) | os asteriscos |

Continua **não sendo** um renderizador de Markdown: link, tabela, citação,
código e lista numerada deram **zero** nos 89 e não são reconhecidos, com teste
afirmando isso. O nível do heading virou relativo, mapeando as profundidades
presentes para níveis consecutivos **por posição, nunca por subtração** — `##`
com `####` daria `h2` e `h4` na subtração, o salto que o `heading-order`
reprova.

> **Foi a guarda de acessibilidade que avisou.** O `article-body` saiu da lista
> de nível fixo permitido: ele fixava `h2` para não abrir salto a partir do
> `h1`, e pagava achatando a hierarquia.

O prompt passou a fixar um subconjunto fechado e a **época subiu para `v2`** — a
mudança conceitual de formato que o campo foi documentado para marcar.
**Verificado renderizando os 89 pelo componente:** 394 `<strong>`, 12 `<ul>`,
56 `<hr>`, só `H2` e `H3`, nenhum nível pulado, **zero marcação no texto**.

**7. A notícia sem foto virou card de texto.**

**1.703 (25,5%)** não têm imagem em lugar nenhum do feed. Recebiam a caixa com
o placeholder de marca — um retângulo laranja com um "N" a cada quatro células,
e de largura cheia na tela de leitura.

O que entra não é "o mesmo card sem a imagem": a manchete sobe um degrau da
escala e ganha uma linha antes de truncar, o dek ganha três, e um filete da cor
da categoria segura a coluna. **Medido no navegador a 1280 px: a célula mantém
exatamente a mesma altura das vizinhas com foto — 387 px**, então o ritmo da
grade fica intacto (a única coisa que o retângulo resolvia). Manchete de 18 →
22 px, dek de 15 → 16 px, nada truncado.

O placeholder **mudou de papel**: fica com o caso em que sempre foi certo — a
foto que existe e não carrega, onde a caixa já ocupa espaço e sumir com ela
seria salto.

#### Guardas novas

| Guarda | O que impede |
|---|---|
| `design-tokens` → utilities sombreadas | usar classe de display que um `--spacing-*` sombreia; a lista **deriva dos tokens** |
| `session-nav-parity` | rota de sessão que aparece numa casca e não na outra |
| `admin-nav` | a faixa do painel colapsar pelo mesmo defeito da conta |
| `feed-text-hygiene` (25 casos) | o texto do feed voltar a chegar cru — todos colados de produção |
| `article-body-markdown` | marcação virando caractere na tela, e salto de heading |
| `story-card` (sem foto) | o placeholder voltar a ocupar a célula |

#### Números

| Verificação | Resultado |
|---|---|
| testes | **1.314 → 1.391** (791 API em 60 suítes + 600 web em 66) |
| `turbo lint typecheck test build` | **verde** |
| higiene contra as 6.669 linhas de produção | **7 classes de defeito → 0**, 0 linhas perdendo texto, 0 não idempotentes |
| 89 briefings renderizados pelo componente | **0 vazamentos de marcação**, 0 saltos de heading |
| card sem foto, medido no navegador | **mesma altura de célula (387 px)** |

#### O que ficou em aberto

- **A `/article/[date]` ainda mostra a régua `---` como `<hr>`.** É o que o
  modelo escreveu nos 18 briefings que a usam, e removê-la seria descartar
  conteúdo. O prompt já a proíbe daqui pra frente; **gatilho:** quando os 90
  dias de retenção passarem e nenhum briefing retido tiver `---`, o ramo pode
  sair do renderizador.
- **A baseline visual da §30 está desatualizada** — as 51 capturas são de antes
  do card de texto e do briefing renderizado. Não é dívida desta fase: é item
  **13.5**, e agora tem um motivo a mais para não ser pulado.

---

### 39. Verificação pós-merge da Fase 12, e o botão que dizia ter feito ✅ 2026-08-25

> Branch `fix/pipeline-trigger-truth`. O ritual completo contra produção depois
> do merge do PR #137, mais o achado que ele produziu — que não estava na Fase
> 12 e só apareceu porque a verificação foi feita.

#### O ritual, com os três passos

| Passo | Resultado |
|---|---|
| **Lighthouse**, 7 rotas | **verde**. Perf 95 · 92 · 96 · 96 · 93 · 97 · 96, e **100 em acessibilidade nas sete** |
| **Smoke E2E** (rodou sozinho no merge) | **23 passaram, 6 pulados, 0 falharam** |
| **Baseline visual** | 51 capturas rodadas, **não commitadas** — ver abaixo |

O 100 de acessibilidade na `/pt-BR/article/2026-08-25` é evidência direta de que
o mapeamento `##` → `h2` e `###` → `h3` está certo: `heading-order` mediria o
salto se estivesse errado.

**Os deploys, conferidos e não presumidos.** A Vercel publicou o commit do merge
(`032bf12a`, 15:49:31Z), e a API reiniciou 1,3 min depois do merge (`uptime` de
655 s contra 12,2 min de relógio) — o que prova o deploy do Render **nesta
direção**, ao contrário do erro que o `CLAUDE.md` já registra.

#### Seis dos sete achados da Fase 12, confirmados no ar

- **Card de texto** — 16 cards de grade na Home, 2 sem foto, medidos com
  manchete **22 px** contra 18, dek 16 px, filete `rgb(240, 122, 69)`, e
  **zero** placeholders laranja no site inteiro. Linhas da grade com alturas
  iguais (408/408, 384/384).
- **Briefing** — 9 `<strong>`, **11 `<h2>` e 10 `<h3>`**, 5 `<hr>`, 2 `<ul>`, e
  nenhum `**` visível.
- **Tag `<img>`** — não vaza mais como texto, conferido numa notícia da G1 cujo
  `content` bruto ainda abre com `<img>`.
- **Rótulo "Trecho"** — some quando não há corpo; a dica da fonte entra no lugar.
- **Faixa da conta e link de admin** — o chunk servido pela Vercel, buildado do
  commit mergeado, tem `inline-flex` e **zero** `inline-block`.

#### O sétimo não estava no ar, e a razão é o mecanismo

A higiene de texto age pela **ingestão** e pela **etapa 8.5**, e a última
execução do pipeline foi às 11:00 UTC — **antes** do merge das 15:48. Medido no
acervo logo depois: 63,8% ainda com tag HTML, 60,7% com dek acima de 320.

O efeito, medido na pior linha (`/news/81ea73f8…`, G1):

> dek de **14.950 caracteres num `<p>` sem clamp = 8,1 telas** de subtítulo
> cinza, e logo abaixo **o mesmo texto** de novo como corpo. Página inteira:
> **24 telas**.

Rodando as funções reais sobre essas linhas, a previsão do que a 8.5 faria:

| Notícia | Tela antes | Tela depois | Duplicado eliminado |
|---|---|---|---|
| G1 · Juscelino | 29.825 chars | **14.875** | 14.950 |
| Valor · Agenda | 26.264 | **13.075** | 13.189 |
| G1 · Talebã | 24.497 | **12.208** | 12.289 |

**A baseline não foi commitada por isso**: as 51 capturas documentariam um
estado transitório, e a `/news/[id]` mostra `"The post … appeared first on
InfoMoney."` no dek **e** no trecho. Recapturar continua sendo item **13.5**,
depois que o acervo estiver curado.

#### E então o botão do painel

A recomendação foi disparar o pipeline. O painel foi clicado, disse **"Pipeline
disparado com sucesso"** — e nada aconteceu:

| Sinal | Esperado se tivesse rodado | Medido |
|---|---|---|
| `generatedAt` do briefing | ~16:2x | **11:00:10Z** |
| `promptVersion` | `v2-…` | **`v1-a7d3efd7`** |
| total de notícias | > 6.669 | **6.669** |
| tag HTML no corpo | 0% | **63,7%** |
| `uptime` da API | — | 38 min, **sem reinício** |

A causa está em `triggerPipeline`, e é antiga: **idempotência por dia**. Com um
run de hoje em `SUCCESS` ou `RUNNING`, ele devolve o id **daquele** e não
executa nada. A regra está certa — dois runs no mesmo dia gerariam o briefing
duas vezes e gastariam duas chamadas de IA.

**O defeito é a resposta.** Ela era `{ status: 'started', pipelineId }` nos três
casos; o BFF traduzia para `success: true`; o painel imprimia a frase verde. E,
com schema de resposta declarado, **o schema é o contrato**: enquanto ele
dissesse `z.literal('started')`, não havia como a rota contar a diferença nem
que o serviço a soubesse.

#### A correção

- **`triggerPipeline` devolve `PipelineTrigger`** — `outcome` (`started` ·
  `already-running` · `already-succeeded-today`), `pipelineId` e `startedAt` do
  run **referido**. Os dois "já" têm desfechos separados porque levam a ações
  opostas: um pede esperar, o outro diz que não vai rodar de novo hoje.
- **O schema declara o enum**, com guarda de compilação contra o tipo
  compartilhado — o mesmo padrão de `routes/events/schemas.ts`.
- **O painel diz qual foi, com a hora.** Verde só para `started`; os outros dois
  em `text-ink-secondary`, porque verde afirmaria que algo rodou.
- **O BFF não invalida o cache quando nada rodou.** `revalidatePath` de um run
  que não aconteceu joga fora uma página quente para regenerar a mesma — e, em
  `already-running`, regenera a partir de um banco que ainda está sendo escrito.

#### O que a leitura do BFF revelou de quebra

O comentário dizia *"Pipeline concluído: invalida o cache estático"*, e a rota
da API responde **no aceite**, não na conclusão — o pipeline segue no servidor
por ~55 s. A invalidação é otimista: ela derruba o HTML velho e quem chegar
depois regenera; se a visita cair no meio da execução, a página nasce com o dado
antigo e espera o `revalidate` de 3600 s.

Ficou **dívida com gatilho**, e o comentário agora diz a verdade: esperar a
conclusão exigiria sondar `GET /api/jobs/:id`, outra chamada autenticada dentro
do `maxDuration = 30` da rota, e o cron das 11h ainda paga o cold start do
Render. **Gatilho:** a primeira queixa de ver conteúdo do dia anterior depois de
um disparo manual.

#### Guardas

| Guarda | O que impede |
|---|---|
| `pipeline.test.ts` — três desfechos | o serviço voltar a devolver só o id |
| `jobs.test.ts` — serialização do não-`started` | o schema voltar a um literal e engolir o desfecho |
| `admin-panel.test.tsx` — três mensagens | a tela voltar a dizer "disparado" sem ter disparado |
| `daily-news-api.test.ts` — não revalida | invalidar cache de um run que não aconteceu |

**Verificadas reprovando:** com o desfecho forçado a `undefined`, os dois testes
novos do painel falham — que era exatamente o comportamento de 25/08.

#### A medição que ficou pendente, e virou comando

**Em 31/08 a API estava suspensa** (item 40), então a conferência do acervo
contra o banco não pôde ser feita — o que se mediu foi o HTML estático que a
Vercel servia: 13 telas de leitura, **maior dek de 273 caracteres**, zero
rodapé, zero paywall, zero tag HTML, zero `null`, e `promptVersion:
v2-52effd41` nos briefings de 26–28/08. **A Fase 12 funcionou**; faltou o
número do banco.

E faltou porque **a medição não morava em lugar nenhum** — ela vivia num arquivo
temporário da sessão. Virou
`pnpm --filter @newranews/api archive:hygiene`: varre `/api/news`, conta as seis
classes de defeito, e sai 1 se alguma tiver linha, 2 se a API não responder.
Mesmo padrão do `capture-visual-baseline.mjs` — manual, contra produção, com a
saída servindo de evidência.

Os três caminhos foram verificados contra uma API de mentira: acervo sujo
(6 classes acusadas, com exemplo em cada), acervo limpo, e API fora (explica em
vez de estourar com `Unexpected token '<'`, que foi como a primeira versão
morreu).

#### Números

| Verificação | Resultado |
|---|---|
| testes | **1.391 → 1.399** (794 API em 60 suítes + 605 web em 66) |
| `lint` · `typecheck` · `test` · `build` | **verde** |
| guardas exaustivas (docs, contrato, autorização) | **84 verdes** |

---

### 40. A API suspensa por esgotar o plano free, e o keep-alive janelado ✅ 2026-08-31

> Branch `fix/keep-alive-window`. Incidente de produção, não fase. O que o
> derrubou não foi código: foi uma conta que ninguém tinha feito.

#### O que aconteceu

Em **29/08/2026, ~13:06 UTC**, a API parou de responder. Não era hibernação — o
Render devolvia **HTTP 503 com a própria página de suspensão**, em 0,24 s, três
tentativas seguidas. Um cold start leva 30–60 s e devolve 200.

O painel do Render dizia: *"Free usage limit reached — Your service is now
suspended until the next billing period."*

#### A conta

O plano free do Render **não cobra requisição — cobra tempo de instância
ligada**: 750 h/mês por workspace, zerando no dia 1º. O serviço dorme sozinho
depois de ~15 min sem tráfego.

O keep-alive era um monitor do UptimeRobot pingando **a cada 5 min, o tempo
todo**. Como 5 < 15, o serviço **nunca dormia**:

```
ligado 24/7  ×  31 dias  =  744 h
teto do free             =  750 h
folga do mês inteiro     =    6 h   (0,8%)
```

> **A medição que provava isso já estava no `CLAUDE.md`, com o sinal trocado.**
> Em 24/08 ela foi registrada como boa notícia: *"a API não estava hibernando —
> o `uptime` cresceu 1.878 s numa janela de relógio de 1.881 s sem uma única
> requisição minha"*. Uptime crescendo 1:1 com o relógio **é** a definição de
> 24/7. A pergunta feita era "ela está dormindo?"; a que faltou era "quanto
> custa ela não dormir?".

**Um número não fecha, e está registrado por isso.** Ligado 24/7 desde o dia 1º,
a API sozinha chegaria a **~685 h** em 29/08 — abaixo das 750. A suspensão
naquele dia sugere **um segundo serviço free no mesmo workspace**. O
`render.yaml` declara só um; o painel pode ter outro criado à mão. **Conferir a
página de uso do Render é o primeiro passo se repetir.**

#### O estrago, medido

O site **não caiu** — as telas de leitura são estáticas com ISR e o
`nullUnlessPublishing` mantém a última página boa no ar. Ele congelou:

| | Estado em 31/08 |
|---|---|
| Home, `/about`, `/en` | 200, servindo o HTML de **29/08 13:06** (`X-Vercel-Cache: STALE`) |
| `/news` | carrega, mas "Não foi possível carregar", oito facetas em `0` |
| `/article/29`, `/30`, `/31` | **HTTP 500** |
| `/news-sitemap.xml` | 200 **com zero URLs** |

#### A decisão

**Janela de 06:00–00:00 BRT** (09:00–02:59 UTC), ping a cada 10 min:

```
18,25 h  ×  31 dias  ≈  566 h    contra 750 h
folga                ≈  184 h    (25%)
```

Duas razões para estas horas: o **pipeline das 11:00 UTC cai dentro dela** (a
API já está acordada quando ele chega), e a madrugada é quando ninguém lê — e o
custo de dormir ali é pequeno, porque Home, briefing e página de notícia são
estáticas com ISR. Quem sente é a `/news`, que é CSR: ~5 s de esqueleto na
primeira visita depois da janela fechada.

**Saiu do UptimeRobot e foi para o GitHub Actions.** Janela de horário no
UptimeRobot é recurso pago — o free só pausa monitor à mão. O repositório é
público, e para repositório público o Actions é gratuito e sem teto de minutos:
a janela virou `.github/workflows/keep-alive.yml`, versionada e revisável, sem
depender de painel de terceiro. **O agendamento do GitHub atrasa**, e aqui isso
custa um cold start para quem chegar na janela perdida — não é gate. **Gatilho
para trocar por cron dedicado:** a `/news` abrir fria em horário comercial com
frequência que incomode.

**O Lighthouse mudou de hora junto**, de 09:00 para 12:00 UTC na segunda. As
09:00 UTC passaram a ser o minuto exato em que a janela abre, e medir enquanto a
API acorda é a armadilha do cold start de novo — a mesma que a auditoria da Fase
8 já custou. 12:00 UTC está no meio da janela e **depois** do pipeline, então o
que se mede é o conteúdo do dia.

#### O que não precisou mudar

**Nenhuma linha de código.** O `lib/timeouts.ts` sempre foi escrito para uma API
que dorme — o cabeçalho dele abre em "o plano free do Render, que hiberna com
~15 min sem tráfego", e os 8 s de `API_TIMEOUT_MS` foram dimensionados **acima**
do cold start medido (4,9 s) e abaixo do teto de 10 s da função da Vercel. O
keep-alive é que era a exceção; a janela devolve o sistema ao comportamento para
o qual ele foi projetado.

As duas defesas independentes continuam: o aquecimento no workflow do Lighthouse
e o prazo do `timeouts.ts`.

#### Alternativas pesquisadas, e por que não

| Opção | Custo | Por que não agora |
|---|---|---|
| Render Starter | US$ 7/mês | resolve tudo; fica como a escolha se a janela incomodar |
| Koyeb free | R$ 0 | **sem teto de horas**, mas 0,1 vCPU e 512 MB — o pipeline diário faz IA e renormaliza 6.669 linhas; migrar sem medir seria trocar um problema por outro |
| Fly.io | ~US$ 2/mês | free tier acabou; é o sempre-ligado mais barato se for para pagar |
| Railway | ~US$ 5/mês | sem free tier permanente |
| Dobrar a API no Next (Vercel) | R$ 0 | cabe no Hobby (2 crons/dia, 300 s), mas são 34 rotas Fastify com plugins e as métricas em memória morrem no serverless — semanas para resolver um problema de US$ 7 |

---

### 41. O README padronizado, e o número que envelheceu em oito arquivos ✅ 2026-08-31

> Branches `docs/standardize-readme` (PR #141, mergeado) e
> `docs/sync-after-readme-standard`. Padronização de documento, não fase.

#### O pedido, e o que ele virou

O pedido era aplicar o `README-GENERATOR.md` — uma especificação de README
padronizado para os quatro repositórios do portfólio (TRAK Assessoria,
Repertório Progressivo, Newra News, Netsheet Engine). A regra central dele é
uma só: **toda afirmação sobre stack, comando, feature ou deploy precisa vir de
um arquivo real do repositório**; o que não for verificável vira pergunta ou é
omitido.

Aplicá-la ao README existente **encontrou cinco afirmações que tinham deixado
de ser verdade** — e nenhuma tinha sintoma. O README é o único documento do
repositório que ninguém guarda: `lint`, `typecheck`, `build`, 1.399 testes,
Lighthouse e smoke passavam por cima de todas.

| O que o README dizia | O que é verdade | Desde |
|---|---|---|
| "Swagger em `/api/docs`" na seção de produção | `isDocsUiEnabled()` devolve `false` em produção — foi assim que `@fastify/static` saiu do processo | Fase 9 |
| "13 feeds RSS" | 12. A Reuters saiu porque `feeds.reuters.com` devolve NXDOMAIN | 24/08 |
| Screenshots de `docs/screenshots/` | São de **16/08**, quatro dias antes de o redesign começar | 20/08 |
| Sem tabela de variáveis de ambiente | São 30, em três `.env.example` | sempre |
| Só português | O padrão exige par bilíngue espelhado | — |

O de produção era o mais caro dos cinco: **um endereço que o leitor tenta e não
existe**. Os outros envelhecem em silêncio; esse falha na cara de quem confiou.

#### O que foi entregue

`README.md` em inglês como padrão e `README.pt-BR.md` espelhado — 281 linhas
cada, 15 seções na mesma ordem. As três telas apontam para
`docs/v2/baseline-v2/`, **em vez de manter cópia própria**: o diretório é
reescrito a cada fase com os mesmos nomes, então a recaptura da 13.5 conserta
os dois de uma vez. Foi a cópia própria que envelheceu quinze dias sem ninguém
ver. **Isto fecha a dívida dos screenshots que a 13 herdava** (item 37).

A coluna "obrigatória" da tabela de env saiu do `envSchema` do Zod, não de
suposição: só `DATABASE_URL`, `GEMINI_API_KEY`, `GROQ_API_KEY` e `JOB_SECRET`
não têm default nem `.optional()`. E as três métricas impressas foram medidas —
`pnpm test` para os testes, `playwright test --list` para os 29 specs, os
`vitest.config.ts` para o piso de 70%. As porcentagens exatas de cobertura
ficaram **de fora**, porque `test:coverage` não foi rodado.

#### O achado que virou guarda

O `13` estava escrito em **oito** arquivos: os dois `CLAUDE.md`, dois
diagramas, a peça de portfólio, o plano da V2, o README, e o parágrafo do
**próprio `rss.provider.ts`** que conta a história da remoção da Reuters e
seguia dizendo treze ao explicar por que uma suíte não deve bater em todas as
fontes.

**Remover uma fonte é uma linha; a contagem dela está escrita em prosa, longe
do array, em arquivos que a mudança não abre.** O `tsc` não lê prosa e a suíte
não lia. Hoje lê: `apps/api/tests/docs/feed-count-drift.test.ts` compara
`rssSources.length` com a contagem escrita nos nove arquivos vivos, nas quatro
formas em que este repositório a escreve (`12 feeds`, `doze feeds`,
`twelve RSS feeds`, `(12 fontes)`).

A lista de arquivos é **explícita**, e é o ponto: `docs/progress.md` — este
arquivo — e a §74 do plano da V2 guardam o `13` de propósito. O primeiro é
diário, a segunda cita o README de 15/08 nomeando a URL de onde copiou.
Corrigir os dois seria reescrever o passado.

**A guarda reprovou na estreia, sobre o texto que a anuncia.** A armadilha
escrita no `CLAUDE.md` para explicar o defeito citava a string velha entre
aspas, e o regex não distingue "afirmo treze" de "cito quem dizia treze". É a
quinta vez que este projeto tropeça na mesma família — guarda estática vê
caractere, não intenção — e a primeira em que o tropeço apareceu antes do
merge, porque desta vez a guarda foi quebrada de propósito para conferir que
reprova.

#### O smoke vermelho, que não era do merge

O merge do PR #141 deixou o `Smoke E2E` vermelho: **3 falharam, 6 puladas, 20
passaram**. Ele falhou igual nos merges #139 e #140, antes deste PR.

Sonda direta: `https://newra-news-api.onrender.com/api/health` devolve **HTTP
503 "This service has been suspended"** em 0,51 s. É a suspensão do item 40 —
as horas do plano free acabaram em 29/08 e voltam no dia 1º.

O que separa as três que caem das 20 que passam é **precisar da API viva**: a
busca por `brasil`, o hero abrindo a matéria e o briefing do dia. As que passam
são servidas pela ISR — inclusive "a listagem carrega com contagem e cards" e
"a contagem das facetas não é zero". **O site de pé com o backend suspenso é o
comportamento desenhado**, e o smoke é o instrumento que mostra a diferença.

#### As duas dívidas de documentação que fecharam junto

**`docs/screenshots/` foi apagado.** Os três `.png` de 16/08 ficaram órfãos
quando o README passou a apontar para a `baseline-v2`, e não havia o que
recuperar deles: são a V1. A lição fica: **captura de tela que mora fora do
conjunto que o ritual recaptura é cópia condenada a divergir** — foi por morar
sozinha que essa envelheceu quinze dias sem ninguém ver.

**`docs/presentation.md` foi reescrito.** A peça de portfólio era de 16/08 e
descrevia a V1 inteira. O que estava errado nela, além do desenho:

| Dizia | É |
|---|---|
| 422 testes (330 API + 92 web) em 49 suites | 1.409 em 127 (804 API/61 + 605 web/66) |
| cobertura backend 97% — e 94% três parágrafos depois | API 98,77% stmts, web 72,79%, medidos em 31/08 |
| Lighthouse 96/96/96/100 | sete rotas, medianas de 92 a 97 (24/08) |
| UptimeRobot mantém o servidor ativo | é o que **causou** a suspensão; hoje é GitHub Actions janelado |
| pipeline de 9 estágios | onze — nove numeradas mais a 7.5 e a 8.5 |
| Swagger em `/api/docs` (produção) | só em desenvolvimento, desde a Fase 9 |
| `docs/diagrams/system-architecture.mmd` | a extensão é `.mermaid` — o link estava quebrado |
| painel dev-only `/dev/dashboard` | não existe mais |
| branch `dev` é a fonte da verdade | `dev` está **182 commits atrás** da `main` |
| "~92 dias de uptime" | a API estava suspensa quando isto foi escrito |

Os "desafios reais" eram todos da V1. Foram trocados pelos sete da V2, que são
melhores como material de entrevista porque cada um tem número e guarda: a
multiplicação de 744 h contra 750 h, o `revalidate` que não revalidava, o token
`--spacing-block` gerando um segundo `.inline-block`, a correção de dado que
quase apagou 5.635 corpos, o balde de rate limit compartilhado por
`request.ip`, a 404 sem folha de estilo e o botão que confirmava sem ter feito.

**O bloco de volume diário saiu, e não foi substituído.** A API está suspensa;
medir produção sem produção no ar é chute. O documento carrega a lacuna com o
motivo escrito e o comando que a preenche.

#### Dívida que não fecha aqui

- O diagrama ER continua com 3 entidades contra 12 no schema (item 37).
- Zero tags e nenhum `CHANGELOG.md`.
- A newsletter continua sem entregar a assinante real — domínio não verificado
  no Resend.

---

### 42. O keep-alive sai, e o que ele comprava foi medido ✅ 2026-09-01

> Branch `chore/drop-keep-alive`. Fecha o incidente do item 40 — não com uma
> terceira tentativa de manter a API acordada, e sim medindo o que isso valia.

#### Duas tentativas, e por que as duas falharam

**1. UptimeRobot a cada 5 min, o tempo todo** (até 31/08). Como o Render dorme
aos 15 min e 5 < 15, o serviço **nunca dormia**: 744 h contra o teto de 750, com
0,8% de folga. Em 29/08 as horas acabaram e a API foi suspensa até o dia 1º —
**três briefings perdidos** (30/08, 31/08, 01/09).

**2. Workflow do GitHub Actions com janela de horário** (31/08 → 01/09). Medido:
**2 execuções contra 46 esperadas**, uma delas 47 min atrasada e fora da janela.
A documentação do GitHub pede **no mínimo 15 min** em repositório público e avisa
que execução agendada é despriorizada e descartada em silêncio. O Render dorme
aos 15 min: os dois números não deixam folga, e **o mecanismo não podia
funcionar**. Foi por isso que a API estava fria às 11h de 01/09, quando o
pipeline tentou disparar.

#### O que faltou fazer antes das duas: medir o que o keep-alive comprava

| De onde a tela tira o dado | Rotas | O leitor espera? |
|---|---|---|
| estática + ISR, dado no HTML | `/`, `/news`, `/article`, `/about`, `/newsletter` | **não** |
| ISR sob demanda, 1ª visita ao item | `/news/[id]`, `/article/[date]` | sim, uma vez, **com esqueleto** |
| busca no navegador | `/account`, `/favorites`, `/admin`, `/news` ao filtrar | sim, uma vez, **com esqueleto** |

A `/news` **já traz a primeira página e as facetas no HTML estático**
(`prefetch(getNews(1, 20))`), e o TanStack Query tem `staleTime` de 5 min — ela
nem busca ao montar. Nenhuma rota deixa alguém diante de tela em branco: os
`loading.tsx` e os esqueletos já existem.

**O que o keep-alive comprava:** ~5 s de esqueleto na primeira matéria aberta em
cada sessão — e essa requisição acorda a API para o resto da visita.
**O que custava:** 99% da cota mensal, e dois dias de site congelado.

> **A premissa vinha da Fase 8**, quando o cold start derrubava o Lighthouse. As
> fases seguintes puseram prefetch e ISR em tudo, e ninguém reconferiu se ela
> ainda valia. **Premissa herdada tem prazo de validade igual à medição que a
> originou.**

#### O que já não depende de a API estar acordada

- **O pipeline** — a rota do cron aquece antes de disparar (item 40 do PR #143).
- **O gate do Lighthouse** — o passo "Warm production" bate duas vezes em cada
  URL antes do collect, desde 23/08.

#### Medido e recusado: assar as páginas de detalhe

A ideia era pôr as matérias recentes no `generateStaticParams` em vez de `[]`,
eliminando o único caso em que o leitor espera.

**O custo de build é baixo** — medido em 01/09, com a API quente, ~199 ms por
página (duas chamadas em paralelo), nos dois idiomas:

| Matérias assadas | Chamadas | Somado ao build |
|---|---|---|
| 36 (as da Home) | 144 | **~2 s** |
| 300 | 1.200 | ~20 s |
| 7.724 (tudo) | 30.896 | ~8,5 min |

**O que o mata é a validade.** Medido no mesmo dia: **as 36 matérias linkadas na
Home são todas do dia** (idade mediana 0,0 dias), e o pipeline traz ~530 novas
por dia. O `generateStaticParams` roda **só no build** — assar hoje cobre hoje, e
amanhã a Home linka 36 outras, nenhuma assada.

Só funcionaria com **rebuild diário** disparado depois do pipeline: peça nova,
com falha própria, que **descarta o cache da ISR inteiro a cada deploy** —
deixando todas as páginas frias, o oposto do objetivo. Seria a terceira
engenhoca para o mesmo problema.

#### Consumo, antes e depois

```
24/7 (até 29/08):   744 h/mês   99,2% do teto   <- suspendeu a API
janela (31/08):    ~566 h/mês   75%             <- nunca funcionou de fato
sem keep-alive:  ~60–150 h/mês  8–20%
```

#### Se um dia incomodar

Nessa ordem, e só com medição na mão: **cron-job.org** (gratuito, mas sem SLA e
sem garantia de execução, por escrito na documentação deles) ou **Render Starter
a US$ 7/mês** (sem hibernação, sem teto, sem terceiro). O runbook está em
`docs/setup.md` §9.0, junto com o que conferir se a API for suspensa de novo.

---

### 43. O título e o dek do briefing paravam de mostrar Markdown ✅ 2026-09-01

> Branch `fix/briefing-dek-markdown`. Nasceu de um sintoma de uma linha na
> verificação do item 39 — `**` aparecendo no subtítulo do briefing — e a
> medição achou um campo pior do que o procurado.

#### O sintoma, no briefing de 01/09 em produção

```
** no dek?         true
<strong> no dek?   false
<strong> no corpo? true
```

A Fase 12 ensinou o **corpo** a renderizar ênfase (`article-body`). O
**subtítulo** ficou de fora, e ninguém percebeu porque os dois vêm do mesmo
documento: `Article.summary` é derivado do Markdown que a IA escreve — a
primeira linha que não é heading — e vai direto para a tela, sem renderizador.

#### O que a medição achou, nos 88 briefings retidos

| | |
|---|---|
| subtítulo com marcador de ênfase | 19 (**21,6%**) |
| **título** com marcador de ênfase | 30 (**34,1%**) |
| **título** abrindo com o rótulo `TÍTULO:` impresso como valor | 17 (**19,3%**) |
| subtítulo que é só um rótulo (`Introdução:`) ou uma régua (`---`) | 15 (**17,0%**) |

**O campo mais afetado não era o que se procurava.** O título aparece no `h1`,
na aba do navegador, no card de cada mês do histórico, no cartão de
compartilhamento, no JSON-LD e **no sitemap do Google Notícias** — e o que
estava escrito em 17 deles era `**TÍTULO:** "Braços de Incêndio: Brasil Vivia
em Alerta..."`.

#### Separando por época do prompt, e a conclusão que muda o remédio

| Época | n | dek com ênfase | título com ênfase |
|---|---|---|---|
| `v2` (atual) | 5 | **2** | 0 |
| `v1` | 5 | 0 | 0 |
| `null` (antes do versionamento) | 78 | 17 | 30 |

As 30 do título e as 15 do subtítulo degenerado estão **todas** na época
anterior ao versionamento — o prompt as encerrou. **A ênfase no dek não:** ela
está em 2 dos 5 briefings da época `v2`, que é a que roda hoje. Por isso o
remédio não podia ser "ajusta o prompt e espera".

#### As duas pontas, e por que as duas

- **Na gravação** (`parseMarkdownResponse`, API): tira os marcadores dos dois
  campos e passa a derivar o subtítulo da primeira linha que é **prosa** —
  pulando régua, item de lista e rótulo de seção. Conserta o briefing **novo**
  em todo consumidor de uma vez, inclusive **o e-mail da newsletter**, que não
  passa pela web.
- **Na exibição** (`lib/markdown-text.ts`, web): cobre os **90 dias já
  gravados**, que a correção de gravação não alcança. `plainTitle` também tira
  o rótulo `TÍTULO:` e, **só quando o rótulo estava lá**, as aspas em volta —
  sem rótulo, aspas ficam, porque uma manchete pode ser inteira uma citação.

É a mesma divisão de trabalho da higiene de texto da Fase 12: a ingestão
conserta o que entra, a tela cobre o que já está lá.

#### Ensaiado contra produção antes de mergear

Reprocessando os 88 briefings com a regra nova de derivação:

```
subtítulo degenerado:  15 antes  ->  0 depois
21 dos 88 summaries mudariam, e cada substituição é uma frase de abertura real
```

E as duas funções de exibição sobre os mesmos 88: **30 títulos e 19 subtítulos
mudam, 0 campos viraram vazios, e 0 títulos perderam texto além dos
marcadores.** A regra do projeto — correção de dado se ensaia contra produção —
é o que separou "tira o rótulo" de "come a manchete".

#### O detalhe que quase passou: a deduplicação usa o dek como chave

`parseArticleBody` remove o parágrafo de abertura do corpo comparando-o com o
dek exibido. Com o dek limpo e o corpo ainda em Markdown, a comparação **para
de casar** e o parágrafo apareceria **duas vezes** — uma como subtítulo, outra
abrindo o corpo. A comparação passou a normalizar as duas pontas, o que também
a deixa indiferente a de qual lado veio o texto: briefing novo (gravado limpo)
e retido (gravado com marcador) deduplicam igual.

#### Guardas

- **`tests/lib/markdown-text.test.ts`** (web) — comportamento das duas funções
  mais **uma varredura exaustiva**: todo módulo de produção que lê `.title` ou
  `.summary` de um briefing tem de envolver a leitura no helper. Confirmada
  reprovando: tirar o `plainTitle` de um dos oito pontos acusa
  `components\editorial\briefing-card.tsx:84 — briefing.title`. Ela existe
  porque este defeito nasceu de um campo exibido sem que ninguém perguntasse de
  onde vinha.
- **`tests/providers/ai-utils.test.ts`** (API) — 8 casos novos, e **5 deles
  reprovam contra o código antigo** (os outros 3 são regressão: o corpo
  continua com o Markdown intacto, `3 * 4 = 12` não é ênfase, e "Introdução a
  um dia difícil" é manchete, não rótulo).

**1.416 testes em 127 suítes → 1.433 em 128** — +8 na API, +9 na web, que é
o arquivo novo. (A contagem escrita no `CLAUDE.md` dizia 1.409: estava 7 testes
atrás, e foi medida de novo em vez de incrementada.)

#### O que fica em aberto, e é limitado

Os **15 subtítulos degenerados já gravados** continuam degenerados na tela: o
texto certo não está no campo, e a exibição não tem de onde tirá-lo. Trocá-lo
pela primeira linha do corpo ali seria pior — é ele que a deduplicação usa como
chave, e um dek que não casa com o corpo faz o parágrafo de abertura aparecer
duas vezes. **Eles envelhecem com a retenção de 90 dias**: o mais novo é de
05/08/2026 e sai em ~03/11/2026. Nenhum briefing novo pode nascer assim.

---

### 44. Os diagramas descreviam um sistema que não existe mais ✅ 2026-09-01

> Branch `docs/diagrams-v2`. **Item adiantado da Fase 13.5** — nasceu de uma
> pergunta feita enquanto o README era atualizado ("os diagramas estão certos?")
> e a conferência achou muito mais do que a pergunta supunha.

#### O que a conferência mediu

Os quatro `.mermaid` eram de **16/08/2026** e tinham sido tocados **uma única
vez** desde então, no commit que corrigiu a contagem de feeds (`3db28ce`). A
sintaxe dos seis diagramas do repositório — os quatro do diretório e o bloco
embutido em cada README — estava **correta**: os seis passam no parser do
Mermaid 11 e renderizam. O defeito era inteiramente de conteúdo.

| Diagrama | O que dizia | O que é |
|---|---|---|
| `er-diagram` | 4 tabelas, 2 enums | **12 tabelas, 8 enums** |
| `system-architecture` | keep-alive do UptimeRobot | **removido em 01/09** (item 42) |
| `system-architecture` | Swagger em produção | **desregistrado desde a Fase 9** (`isDocsUiEnabled`) |
| `system-architecture` | shadcn/ui | **Base UI** — `shadcn` é só o CLI, em devDependencies |
| `system-architecture` | 4 rotas de frontend | **15 páginas** em `app/[locale]` |
| `system-architecture` · `data-flow` | pipeline de **9 etapas** | **11** — faltavam a 7.5 e a 8.5 |
| `pipeline-sequence` | `{ status: "started", pipelineId }` | `{ outcome, pipelineId, startedAt }` desde o item 39 |
| `data-flow` | `S5 -.-> S9` rotulada "artigo gerado alimenta o site" | aresta sem sentido: sai da seleção e chega nas métricas |

O `er-diagram` ainda declarava, no cabeçalho, que **"as tabelas são
desacopladas por design (sem FKs)"**. Deixou de ser verdade quando a Fase 12
criou `BriefingSource` e `PipelineEvent`, as duas com FK real e
`onDelete: Cascade`.

#### O padrão, e é o mesmo do item 41

**Nada acusava.** `tsc` não lê diagrama, a suíte não lia, e ninguém reabre um
`.mermaid` ao acrescentar uma tabela ou uma rota — a mudança não abre o arquivo.
É a família da contagem de feeds em oito lugares: **descrição que mora longe do
que descreve, e que só um leitor humano compara**. A diferença é que aqui o
número não está escrito em prosa, está na *forma* do desenho.

Corolário do item 41, agora com um segundo caso: **documento não tem CI**. As
duas vezes que este projeto pegou deriva de documentação foi porque alguém
mandou conferir afirmação por afirmação contra um arquivo real — nunca porque
uma ferramenta reclamou.

#### Seis diagramas, e os dois novos são função que não aparecia em lugar nenhum

Os quatro foram reescritos contra o código, e entraram dois:

- **`frontend-routes.mermaid`** — as 15 páginas de `app/[locale]`, agrupadas por
  função (leitura pública · conta · admin), com o modo de renderização de cada
  uma e o papel do `middleware.ts`. O de arquitetura mostrava quatro rotas, e
  espremer quinze mais os modos ali dentro deixaria os dois ilegíveis.
- **`auth-flow.mermaid`** — a sessão, que é o mecanismo menos óbvio do sistema:
  o cookie do next-auth **nunca chega na API**, que está em outro host, e quem
  atravessa é um JWT HS256 com escopo (`purpose`) assinado com o segredo
  compartilhado. Contas, favoritos, preferências e admin existem desde a Fase 6
  e não apareciam em diagrama nenhum.

#### Duas coisas sobre o parser do Mermaid, que custaram uma rodada

As duas só aparecem quando se renderiza de verdade, e **as duas foram
introduzidas pela reescrita** — não existiam nos arquivos de 16/08:

1. **Linha com `%%` sozinho quebra `flowchart` e `erDiagram`.** O comentário
   vazio não consome a quebra de linha, e o parser recebe `%%%%flowchart TB`.
   Em `sequenceDiagram` a mesma linha passa — são parsers diferentes, e foi por
   isso que o `auth-flow` passou verde enquanto os outros quatro reprovavam.
   Separador de parágrafo em cabeçalho de diagrama precisa de conteúdo: `%% ---`.
2. **`;` dentro de `Note` de `sequenceDiagram` termina a instrução.** O resto da
   nota vira instrução nova e o erro sai a três linhas de distância, apontando
   para texto que está certo.

#### Guarda

**`apps/api/tests/docs/diagram-drift.test.ts`** — compara **conjuntos derivados
da fonte**, não contagens:

- toda `model` do `schema.prisma` tem entidade no ER, e todo `enum` é nomeado;
- toda `page.tsx` de `app/[locale]` está no mapa de rotas — **e o mapa não
  inventa rota que não existe**, que é a direção oposta e pega o desenho que
  envelhece ao contrário;
- toda etapa que o pipeline **anuncia** (o segundo argumento de
  `logPipelineEvent`) está desenhada nos dois diagramas do pipeline.

**Contagem seria a guarda errada aqui.** A etapa 2 acontece dentro dos providers
e não grava `PipelineEvent`: contar marcadores dá 10, a prosa diz 11, e os dois
estão certos. Conjunto não tem esse problema — exige que toda etapa que se
anuncia esteja desenhada, e não opina sobre as que não se anunciam.

**Confirmada reprovando, uma quebra por asserção:** entidade renomeada, enum
renomeado, `/about` virando `/aboutx` (que reprova nas duas direções de uma vez)
e `8.5` virando `8.6` derrubam **5 testes**, e o caso da `pipeline-sequence`
segue verde — o que prova que o `it.each` é por arquivo, e não uma asserção só
disfarçada de duas.

O `data-flow.mermaid` também entrou em `ARQUIVOS_VIVOS` da
`feed-count-drift.test.ts`, porque passou a nomear a contagem de feeds.

**1.433 testes em 128 suítes → 1.441 em 129** — +8 na API (7 do arquivo novo,
1 do arquivo a mais na guarda de feeds), web inalterada em 618.

#### O que veio junto, porque estava errado pelo mesmo motivo

- **`docs/presentation.md`** — o diagrama ASCII ainda mostrava o keep-alive do
  GitHub Actions, e apontava a seta para o **Postgres**. Trocado pelo aquecimento
  antes do disparo, com o Resend e o BFF que faltavam.
- **Os dois READMEs** — a aresta `DB --> SEL` sugeria que a seleção lê do banco
  (ela roda sobre a lista deduplicada em memória), e a prosa chamava o cron
  interno do Fastify de *fallback*, que é justamente o que o comentário do
  `daily-pipeline.job.ts` nega com todas as letras: *"não é rede de segurança —
  é o caminho feliz de quando a API já estava acordada"*.

#### O que fica em aberto

A **recaptura da baseline visual** da 13.5 continua pendente — é o outro item
que envelheceu pelo mesmo motivo, e não foi tocado aqui. As 51 capturas de
`docs/v2/baseline-v2/` seguem sendo de antes da Fase 12, e são elas que as três
telas do README apontam.

### 45. A NewsData que não tinha voltado vazia, e o run que ninguém sabia medir ✅ 2026-09-02

> Branch `claude/newra-pipeline-news-collection-ff9b6f`, PR #148. Nasceu de uma
> pergunta de uso — *"as notícias estão todas de ontem, o pipeline rodou hoje?"*
> — e a resposta foi **sim**. O que a investigação achou não foi o defeito
> procurado, e sim o fato de que **não havia como responder aquela pergunta**.

#### A pergunta, e a resposta medida

O run de 02/09 abriu às 11h00 UTC, colheu **351 notícias de 42 fontes** e gravou
o briefing 12 s depois. Contra os seis runs anteriores, está dentro da faixa:

| coleta | itens | fontes | RSS | NewsData (veículos) | publicadas na véspera |
|---|---|---|---|---|---|
| **02/09** | **351** | **42** | 284 | **67 (34)** | 39% |
| 01/09 | 444 | 51 | 371 | 73 (39) | 36% |
| 29/08 | 425 | 49 | 351 | 74 (38) | 52% |
| 28/08 | 385 | 54 | 312 | 73 (43) | 42% |
| 27/08 | 367 | 36 | 299 | 68 (26) | 38% |
| 26/08 | 376 | 47 | 305 | 71 (36) | 39% |

O que o leitor viu tem duas causas somadas, e nenhuma é defeito: **o pipeline
roda uma vez por dia, às 08h de Brasília** — às 22h, a matéria mais nova do site
tem catorze horas — e **~39% de toda colheita chega carimbada com a data da
véspera**, porque é assim que os feeds publicam. Os 39% de 02/09 são a norma da
série, não uma anomalia.

#### O erro de medição, que é o achado transferível

A primeira leitura afirmou que **a NewsData tinha voltado vazia em 01/09** e que
aquele run colhera 49 itens de 7 fontes. Estava errado, e a conclusão saiu antes
da verificação.

A causa: a varredura pegou as **400 notícias mais recentes por `publishedAt`** e
agrupou por dia. O run de 02/09 (351 itens) cabe inteiro nessa janela; o de
01/09 (444) não — só os 49 mais frescos dele apareciam, e o que sobrava era RSS
por acaso, então a ausência da NewsData virou conclusão. **Foi a cauda de um
recorte lida como se fosse um run.** Varrendo 2.600 itens e agrupando por
`createdAt`, os números da tabela aparecem e a NewsData está lá todos os dias.

`publishedAt` é do veículo e `createdAt` é do pipeline — **só o segundo responde
"o que esta execução trouxe"**. Está na lista de armadilhas do `CLAUDE.md`.

A NewsData foi sondada direto para fechar a questão: as **oito categorias
respondem 200** entre 0,52 s e 0,84 s, isoladas e nas oito em paralelo, e os
limites do plano free (`X-RateLimit-Limit: 60` por janela e
`X-API-Limit-Remaining: 190` de 200 diárias) estão longe das **8 requisições por
dia** que o pipeline gasta.

#### O defeito real, achado de passagem

**Não havia como distinguir um run de 351 de um run de 49.** O provider de RSS
trata falha por feed desde o começo — `Promise.allSettled`, prazo de 30 s por
requisição e um aviso por fonte vazia. O da NewsData.io não tinha nenhuma das
três, e a assimetria não tinha motivo.

| Ponto | Antes | Agora |
|---|---|---|
| `newsdata.provider.ts` | `Promise.all` nas 8 categorias | `Promise.allSettled` — uma que rejeita não descarta as outras sete |
| `newsdata.provider.ts` | `fetch(url)` sem prazo | `AbortSignal.timeout(15_000)` |
| `newsdata.provider.ts` | oito respostas viram um número só | aviso por categoria que falha ou vem vazia |
| `news-fetcher.service.ts` | `console.warn` no stdout do Render | `warnings: FetchWarning[]` no retorno |
| `pipeline.service.ts` | run degradado idêntico a run bom | `PipelineEvent` `WARN` + `DailyMetric.pipelineErrors` |

**Feed vazio é registrado e não conta como erro.** No run de 02/09, quatro dos
doze feeds ficaram legitimamente vazios — os especializados publicam devagar.
Contá-los faria a luz acender todo dia, e luz que acende todo dia é luz que se
aprende a ignorar; mas a fonte que morreu de vez só aparece na sequência de dias
vazios, que é exatamente como a Reuters passou despercebida.

**Degradado não é falho:** o run continua `SUCCESS`, porque o dia teve briefing.
Reprová-lo mentiria na direção oposta.

**823 → 837 testes**, em 62 suítes. Os dois que afirmavam `rejects.toThrow`
codificavam o contrato antigo — uma categoria ruim derrubando as oito — e
viraram as três formas de uma categoria falhar sem levar as outras. As guardas
foram verificadas quebrando o código de propósito (`allSettled` de volta para
`all`, bloco de `warnings` desligado) e reprovaram.

#### O que fica em aberto

O sinal existe, mas **ninguém é avisado**: `GET /api/dev/logs` lista só runs
`FAILED`, e um run degradado fecha em `SUCCESS`. Ler o `WARN` exige abrir
`GET /api/dev/logs/:id` ou olhar `DailyMetric.pipelineErrors`. **Gatilho para
alarme de verdade:** o primeiro run com `pipelineErrors > 0` que passar
despercebido por mais de um dia.

---
### 46. A etapa 8.5 segurava o event loop, e o Render matava a instância ✅ 2026-09-03

> Nasceu de um e-mail do Render — *"HTTP health check failed (timed out after 5
> seconds)"* — e da pergunta de sempre: **o pipeline de hoje rodou?** Rodou, e o
> briefing foi gravado **2 s antes** de o processo parar de responder. A margem
> era essa.

#### O que a verificação mediu, antes de olhar o log

Tudo verde do lado de fora: briefing de 03/09 no ar, **377 itens de 45 fontes**
(faixa normal — 02/09: 351/42, 01/09: 442/51), NewsData presente, CI, Gitleaks e
Smoke E2E verdes no merge da madrugada, e o `archive:hygiene` fechando com
**`Acervo limpo`** — as seis classes de defeito da Fase 12 em **0,0%** sobre
8.190 linhas.

**E foi a higiene limpa que deu a primeira pista.** A etapa 8.5 tocou **zero
linhas antigas** naquele run: em regime ela varre o acervo inteiro e **não
escreve nada**. O trabalho que derrubou a API era trabalho jogado fora.

#### A linha do tempo, do log do Render

```
11:00:20.717  artigo persistido (etapa 7)
11:00:22.677  /api/health -> 200 em 0,84 ms      <- ultimo respondido
              --- 45,2 s de silencio absoluto ---  ~9 health checks perdidos
11:01:07.926  [server] received SIGTERM            <- o Render matou a instancia
11:01:19.913  Server listening (processo novo)
11:02        e-mail do alerta
```

Os health checks chegavam a cada **5,0 s** como relógio, respondidos em
**0,80–1,20 ms** durante as etapas 1 a 6. Depois das 11:00:22, nenhum.

**A hipótese foi levantada, descartada e reconfirmada** — e o descarte foi erro
de amostra: o primeiro recorte de log cobria só as etapas 1–6, que são **I/O**
(fetch de feed, chamada de IA) e deixam o event loop livre. A única etapa
CPU-bound é a **8.5**, e ela começa exatamente onde o silêncio começa.

#### A causa

`renormalizeStoredNews` era **uma consulta só**: `findMany` sem `take` trazendo
as 8.190 linhas com `content`, e um `for` síncrono passando por todas —
`decodeEntities`, `sanitizeTitle`, `sanitizeDescription`, `splitDekAndBody`,
`extractImageFromHtml` e o classificador lendo o texto inteiro — sem devolver o
event loop uma vez sequer. Com **0.1 vCPU** no plano free, 45 s.

**Não era memória, e medir isso primeiro evitou a correção errada.** O acervo
inteiro são ~27 MB de texto (1.706 chars por linha × 8.190), ~53 MB com
overhead de objeto — folgado nos 512 MB. Paginar aqui é sobre **não segurar a
CPU**, não sobre caber na RAM.

#### A consequência que passou do e-mail

O `SIGTERM` chegou no meio da 8.5, e o `shutdown` faz `process.exit(0)`:

- **o run ficou zumbi.** O `status` só vira `SUCCESS` na **etapa 9**, e o update
  pós-etapa 7 grava apenas `newsCount` e `articleId`. A linha ficou em `RUNNING`
  para sempre — e como a idempotência aceita `RUNNING` como "já tem run hoje",
  **o cadáver recusava todo disparo pelo resto do dia**, com a tela dizendo "já
  está rodando" sobre algo que morreu de manhã. É o espelho do episódio de
  25/08 (item 39), quando o painel dizia "disparado com sucesso" sem ter
  disparado;
- **a `DailyMetric` de 03/09 não foi gravada** — etapa 9 nunca chegou.

#### A correção

**Na varredura** (`news-renormalizer.service.ts`): leitura paginada por cursor
(`READ_PAGE_SIZE = 500`) com respiro a cada `YIELD_EVERY = 100` linhas, mais um
respiro entre lotes de escrita. O respiro é `setImmediate`, que roda na fase
*check* — **depois** da fase de poll —, então o I/O que esperava é atendido;
`await Promise.resolve()` não serviria, porque a microtask volta no mesmo tick.
Maior bloqueio contínuo: de 45 s para ~0,55 s.

O `orderBy` ganhou `{ id: 'asc' }` como desempate: `publishedAt` repete —
a colheita carimba dezenas de linhas no mesmo segundo — e cursor sobre ordem
ambígua pula e duplica linha.

**Na idempotência** (`pipeline.service.ts`): `RUNNING` há mais de
`STALE_RUN_MS` (15 min) é enterrado como `FAILED` e o disparo segue. Quinze
minutos é folga sobre o **pipeline inteiro** — os runs medidos fecham entre 20 s
e 60 s, mesmo com as três tentativas do Gemini e o fallback no caminho. O
`errorStage` fica **null de propósito**: o `currentStage` morreu com o processo,
e chutar uma etapa poria no banco um número que ninguém mediu.

O desfecho continua `started`, porque é o que o chamado fez. O cadáver é história
do run velho e está gravada nele — `FAILED` com `reason: 'stale-running'` e um
`PipelineEvent` de etapa 0.

#### As guardas, e vê-las falhar

**837 → 848 testes.** As duas que importam são as do respiro, e elas não
conferem `take`: um teste de `take` passaria com o laço de novo síncrono. Elas
agendam um `setImmediate` **antes** da varredura e perguntam **em que ponto** ele
rodou — contando leituras de campo por um getter na fixture. Com o laço síncrono
ele só roda depois de tudo (`readsWhenLoopTurned === reads.n`); com o respiro,
no meio. Confirmadas quebrando o código de propósito: as duas reprovaram, as
outras 23 seguiram verdes.

#### `feed-empty` que era `feed-failed`, fechado no mesmo PR

Os três feeds ficaram documentados acima como dívida com gatilho e fecharam
antes de o gatilho disparar — a pergunta seguinte na mesma conversa foi "então
classifica esses três como falhou".

**O problema não era a detecção, era onde ela perdia a informação.**
`fetchFromRss` já sabia, por fonte, qual `fetchSource` tinha lançado — o
`Promise.allSettled` interno via a rejeição direto —, mas só imprimia
`console.warn` e devolvia a lista achatada dos que **deram certo**. `fetchAll`
via essa lista, comparava contra `rssSources` e via a ausência — sem jeito
nenhum de distinguir "lançou" de "respondeu com zero". Superinteressante, Veja
Saúde e Drauzio Varella, em `ETIMEDOUT` havia dois dias, saíam como
`feed-empty`: a mesma classe de "publicou devagar", que **não conta** em
`pipelineErrors`.

A correção é uma função nova, `fetchFromRssWithFailures`, que devolve
`{ items, failures }` em vez de só os itens — `failures` é o `{ source, detail
}` que o `Promise.allSettled` interno já tinha em mãos. `fetchFromRss`
continua existindo como atalho fino sobre ela (`.then(r => r.items)`), então
os 20 testes de `rss.provider.test.ts` não mudaram uma linha. `fetchAll` ganhou
um quarto `FetchWarningKind`: `feed-failed`, que **conta** como erro do run
(a mesma regra de filtro em `pipeline.service.ts` — `kind !== 'feed-empty'` —
já cobria qualquer kind novo sem precisar mexer lá). `feed-empty` continua
existindo para o caso genuíno: fonte que respondeu e não tinha nada.

**848 → 853 testes**, cinco novos: o feed que lança vira `feed-failed` e não
`feed-empty`; a mesma fonte não aparece nas duas classificações ao mesmo
tempo; as duas convivem no mesmo run (o caso real de 03/09 — alguns feeds
fora, outros só quietos); os itens dos feeds que **deram certo** continuam
valendo quando outros do lote falham; e o caso raro em que as doze respondem
sem lançar e sem trazer item nenhum continua virando um único `provider-empty`
para `rss`, em vez de doze `feed-failed`/`feed-empty` idênticos afogando a
linha — o padrão ali sugere o provider inteiro mudo, não doze fontes
coincidentemente quietas na mesma hora.

#### O Gemini caindo pro Groq, investigado — e não é bug daqui

Pergunta seguinte: por que dois dias seguidos (02 e 03/09) o briefing saiu pelo
Groq? O log de 03/09 mostra o quadro inteiro:

```
Gemini API transient error (attempt 1/3), retrying in 1442ms
Gemini API transient error (attempt 2/3), retrying in 2298ms
Gemini provider failed, falling back to Groq: Error: Gemini API error 503:
{ "error": { "code": 503, "message": "This model is currently experiencing
  high demand. Spikes in demand are usually temporary. Please try again
  later.", "status": "UNAVAILABLE" } }
```

Três tentativas, três 503 `UNAVAILABLE`. Não é cota nossa — o pipeline chama a
Gemini **uma vez por dia**, ordens de grandeza abaixo de qualquer teto de
requisições diárias — e não é bug de classificação: `isTransientApiError`
reconhece 503 como transitório, `withRetry` tentou as três vezes com backoff
(1.442 ms, depois 2.298 ms), e o fallback entregou o briefing pelo Groq sem
perda nenhuma. É sobrecarga do lado do Google: "high demand"/`UNAVAILABLE" é a
mensagem pública deles para capacidade insuficiente no modelo, e está
reportada em massa ao longo de 2026 nos fóruns oficiais do Google AI e em
issues como `googleapis/python-genai#1373` — não um sintoma isolado deste
projeto.

`GET /api/metrics/weekly` mostra `aiProviderUsage: { gemini: 3, groq: 1 }` para
a janela 28/08–03/09, que deveria ter **dois** dias de Groq (02 e 03) — o
`groq: 1` conta só o 02/09, porque o `DailyMetric` de 03/09 nunca foi gravado
(a etapa 9 não rodou: é exatamente a consequência do `SIGTERM` na etapa 8.5
descrita acima). Depois desta correção, o `03/09` volta a contar.

**Não pede correção — o mecanismo fez o que devia.** Fica em aberto com
gatilho, não como bug: três dias seguidos de fallback, medido pelo mesmo
`aiProviderUsage.groq` que expôs a lacuna acima.

---

### 47. A esteira que constrói e publica não tinha etapa de segurança ✅ 2026-09-05

> **Fase 10 do `docs/Newra-News-Observability-Plan.md` — o primeiro PR de código
> do plano.** Ela é a primeira porque não depende de nenhuma outra e é a mais
> barata; e é higiene de esteira, não arquitetura.

#### O inventário, reconferido antes de abrir (a regra do §19)

| Achado | Estado em 05/09/2026 |
|---|---|
| `permissions:` declarado | **1 de 5** workflows — só o `gitleaks.yml` |
| Actions fixadas em SHA | **0 de 6** — todas em tag movível (`@v5`, `@v4`, `@v2`, `@v12`) |
| Auditoria de dependência no CI | **nenhuma** |
| SAST | **nenhum** |
| Dependabot | **inexistente** |

Os quatro primeiros são o que o plano escreveu em 04/09; conferidos um a um
contra os arquivos, os quatro estavam certos. As seis actions distintas são
`actions/checkout`, `actions/setup-node`, `actions/upload-artifact`,
`pnpm/action-setup`, `gitleaks/gitleaks-action` e `treosh/lighthouse-ci-action`,
em **21 ocorrências** de `uses:`.

#### O que entrou

**1. `permissions: contents: read` no topo dos cinco workflows** (o Gitleaks já
tinha). Sem a linha, o `GITHUB_TOKEN` herda o padrão do repositório e vai
**inteiro** para dentro de cada action de terceiro que o job executa. Só duas
escritas sobrevivem, e as duas têm motivo escrito: o Gitleaks comenta no PR
(`pull-requests: write`) e o CodeQL publica o SARIF (`security-events: write`).

**2. As 21 ocorrências fixadas em SHA de 40 hex, com o comentário da versão ao
lado** — que é a armadilha 20 do §17: SHA sem `# v4.3.0` é indecifrável, e
ninguém atualiza o que não consegue ler.

> **A tag movível já estava atrás, e isso é o argumento inteiro em uma linha.**
> `pnpm/action-setup@v4` aponta para **v4.3.0** enquanto a v4.4.0 existe há
> tempo. Ou seja: quem usa `@v4` não está em "sempre a última v4" — está em
> "onde o dono da tag deixou o ponteiro", e ele pode movê-lo em qualquer
> direção, retroativamente, sem abrir PR aqui.

**3. `pnpm audit --audit-level=high --prod` no job de lint**, reprovando o
merge.

> **O `--prod` foi medido, não escolhido por gosto.** Sem ele são **35**
> advisories *high/critical* em **17 pacotes**, e a maioria esmagadora é
> ferramenta que nunca é publicada: `eslint@8`, `vitest@2`, o CLI do `shadcn`.
> Uma lista de exceção com 35 linhas é a armadilha 21 do §17 escrita por
> extenso — vira ruído, alguém desliga o passo, e ele deixa de existir de fato
> enquanto continua existindo no arquivo. Com `--prod` são **18**, e as 18 já
> tinham alcance analisado nos itens **9.S** e **10.S**.
>
> O outro lado fica com o Dependabot, e a divisão é de propósito: o `audit`
> **reprova o merge**, o Dependabot **propõe a atualização** — de tudo,
> produção e desenvolvimento.

**4. `pnpm.auditConfig.ignoreGhsas` no `package.json` da raiz**, com as 18, e
**`docs/security-advisories.md`** com o motivo, a data e o gatilho de cada uma.
JSON não aceita comentário, então o identificador fica num arquivo e o argumento
no outro — e os dois não podem divergir. Dezoito advisories, **três gatilhos**:

| Gatilho | Quantas |
|---|---|
| `next` 14 → 15 | 8 do `next` + 7 da cadeia de build que ele carrega (`nanoid`, `postcss`, `browserslist`) |
| `fastify` 4 → 5 | `fastify` e `find-my-way` |
| reabrir a UI do Swagger em produção | `@fastify/static` |

**5. CodeQL** (`javascript-typescript`, `security-and-quality`) no `push` da
`main`, no PR contra ela, e semanalmente — o agendamento é o que pega advisory
nova sobre código que não mudou. **6. Dependabot** para `npm` e
`github-actions`, semanal e agrupado; sem agrupar, uma semana ruim abre quinze
PRs e a resposta humana a quinze PRs de bump é fechar todos.

#### A guarda, e os dois defeitos que ela achou enquanto era escrita

`apps/api/tests/build/workflow-hardening.test.ts` — estática, lendo os `.yml`
como texto, na mesma família do `env-parity.test.ts`. Nove asserções; ela
**reprovou em 7 na estreia**, que é o jeito certo de a fase começar.

Ela achou duas coisas que não estavam no inventário:

- **A contagem de workflows escrita em prosa, e é o item 41 outra vez.** Os dois
  READMEs afirmavam *"Cinco / Five workflows"*; o CodeQL fez seis, e a contagem
  mora em dois arquivos que a mudança não abre — exatamente como o `13` dos
  feeds sobreviveu em oito. A asserção pegou no mesmo turno em que o arquivo
  novo entrou.
- **A própria guarda passava verde sobre o pior caso que existe.** A asserção de
  escrita procurava `^\s+chave: write` — indentado, porque é assim que uma
  permissão aparece dentro do mapa. Só que **`permissions: write-all` é escrito
  na coluna zero**, como escalar, e concede tudo de uma vez: ele passava na
  asserção anterior (declara `permissions:`) e escapava desta. Achado na revisão
  do próprio código, e provado quebrando o `smoke.yml` de propósito para ver a
  versão nova reprovar.

**É a mesma família de sempre, e já é a sexta vez:** a guarda vê caractere, não
intenção. Só se descobre insistindo em vê-la falhar.

#### Números

| | Antes | Depois |
|---|---|---|
| Workflows | 5 | **6** |
| Workflows com `permissions:` | 1 | **6** |
| `uses:` fixados em SHA | 0 de 21 | **21 de 21** |
| Advisories *high* de produção reprovando o CI | — (não havia gate) | **0**, com 18 aceitas por escrito |
| Testes da API | 856 em 62 suítes | **868 em 63** |
| Testes totais | 1.474 em 129 | **1.486 em 130** |

#### A política de merge mudou no meio do PR, e expôs um defeito dele

**Decidido em 05/09/2026: as fases integram na `dev`, e a `main` recebe
`dev → main` por promoção deliberada.** O argumento é da dona da produção: a
`main` é o que está no ar, e mergear fase a fase nela abre janela de site
quebrado por mudança que ainda não precisava estar publicada.

A `dev` estava **217 commits atrás da `main` e zero à frente** — fast-forward
limpo, feito na hora. Uma `dev` velha teria custado mais que a política resolve:
fase desenvolvida contra código que não existe mais.

**E aí o `codeql.yml` deste mesmo PR virou o primeiro defeito da política nova.**
Ele nasceu com `pull_request: branches: [main]`, porque no dia em que foi escrito
tudo mergeava na `main`. Sob a política nova, **todo PR de fase pularia o SAST em
silêncio** — verde, com Lint, Test e Build passando, e nenhuma linha dizendo que
a análise não rodou. O `ci.yml` já aceitava as duas bases desde sempre; o arquivo
novo é que nasceu com uma só.

Virou guarda, e ela compara **conjunto**: `ci.yml` e `codeql.yml` têm de reprovar
PR nas mesmas bases, e workflow novo tem de ser declarado portão de PR ou ganhar
linha escrita dizendo por que não é. `smoke.yml` e `migrate.yml` ficam **só na
`main` de propósito** — um mede o site no ar, o outro aplica migration em
produção.

**A consequência que a promoção herda:** um lote com as fases 4 e 11 aplica as
**duas migrations juntas**. É janela controlada, não é janela zero.

**E o ritual do `CLAUDE.md` mudou de dono:** ele é do **lote promovido**, não da
fase. Rodá-lo depois de um merge na `dev` mede a produção *anterior* e devolve
verde sobre mudança que não está lá — a terceira forma do mesmo defeito que o
gate do Lighthouse já produziu duas vezes.

#### A auditoria da mudança achou mais três, e um item não verificável

Mudança de política não termina no arquivo que a implementa — ela termina quando
todo documento que instrui alguém concorda com ela. A varredura achou:

- **O `CONTRIBUTING.md` mandava ramificar da `main`.** É *o* arquivo que declara
  a política de branch do repositório, e ele contradizia a decisão do mesmo dia.
- **O §19 tinha dois itens seguidos sobre o mesmo PR** (um dizia o título, o
  outro a base), que é como uma sessão fria se confunde. Viraram um.
- **O plano dizia "abrir da `dev`" em prosa e nunca dava o comando** — e o
  próprio §19 declara que *o documento vence a memória da sessão anterior*. Sem
  o comando escrito lá, essa regra não se sustentava: quem seguisse só o plano
  não sabia de onde ramificar. Hoje o §19 traz o `checkout -B ... origin/dev`, a
  conferência dos dois `rev-list --count` e o aviso de nunca forçar o
  alinhamento.

**A guarda nova cobre o modo de falha silencioso das duas direções:** o conjunto
de bases vem do `branches:` do `ci.yml` — a fonte —, e a prosa do
`CONTRIBUTING.md` e do plano é conferida contra ele. Tirar `dev` do workflow
deixa os documentos mentindo; escrever uma base que os portões não guardam dá no
mesmo. Provado quebrando os dois lados.

**O item que a auditoria não conseguiu medir, e a resposta veio pelo painel:** de
qual branch o Render publica. O `render.yaml` **não declara `branch:`** e o token
do CLI estava expirado, então nenhum arquivo deste repositório respondia.
**Conferido no painel em 05/09/2026: `main`** — as duas plataformas publicam da
mesma branch, e a política de promoção está de pé.

Fica a nota de onde a resposta mora: **no painel, não no blueprint.** Se a API um
dia passar a publicar de outra branch, todo merge de fase publicaria a API sem
publicar o site, e nada neste repositório acusaria.

#### O que fica pendente daqui

- **A lista de exceção envelhece por fora.** Advisory nova publicada sobre
  dependência de produção reprova o CI de um PR que não tem nada com ela — é o
  comportamento desejado de um gate, mas surpreende. O procedimento de
  acrescentar linha está no fim do `docs/security-advisories.md`.
- **O CodeQL rodou pela primeira vez neste PR: 201 regras, zero resultados.** O
  número de regras é o que separa "passou" de "passou vazio" — é a suíte
  `security-and-quality` inteira carregada, não um pack que não subiu. **Zero
  hoje não é zero para sempre:** a análise semanal existe justamente para pegar
  regra nova sobre código que não mudou, e o que ela achar entra como trabalho
  próprio, não como correção desta fase.
- **A próxima é a Fase 1 (o logger)**, que é o PR 2 da ordem do §19 e fecha o
  vazamento da DSN.

---

### 48. O log não existia como sistema, e a DSN com senha ia para o stdout ✅ 2026-09-05

> **Fase 1 do `docs/Newra-News-Observability-Plan.md` (§5) — PR 2 da ordem do
> §19.** É a fase de substrato: nada acima dela loga direito enquanto ela não
> existir.

#### O inventário, reconferido antes de abrir (a regra do §19)

| Achado escrito em 01/09 | Estado em 05/09/2026 |
|---|---|
| `app.ts` passa um **booleano** como `logger` | confirmado — `logger: env.NODE_ENV !== 'test'`, sem `level`, `redact`, `serializers` ou `disableRequestLogging` |
| `console.*` contornando o logger | **14**, conferidos um a um (18 ocorrências no `grep`, quatro delas prosa dentro de comentário) |
| A DSN com senha no log | confirmado — `request.log.error({ err })` sem serializer, e a `PrismaClientInitializationError` cita a string de conexão em `err.message` |
| A redação existente cobre só e-mail, num call site | confirmado — `utils/redact.ts`, chamado pelo `resend.provider` |

#### O que entrou

**1. `apps/api/src/utils/logger.ts` — uma instância, duas portas de entrada.**
`buildApp` passa **a instância** para o Fastify; quem não tem `request` importa
`baseLogger` direto. Sem `transport` em nenhum ambiente (armadilha 1 do §17):
`pino-pretty` em produção é um segundo processo em 0.1 vCPU. Quem quiser cor,
`pnpm dev | npx pino-pretty`.

**2. `redactSecrets`, irmão do `redactEmails` no mesmo arquivo — e é ele que
fecha o vazamento.** O `redact` do pino trabalha por **caminho**
(`req.headers.authorization`); uma senha no meio de uma frase não é caminho
nenhum. Três camadas, e a terceira é a que fecha: o **valor literal** de cada um
dos sete segredos que o processo carrega, a senha de uma DSN de Postgres, e o
token de um `Bearer`. Conhecer o valor é o que tira a redação da corrida
armamentista de regex — um segredo que vaze em formato irreconhecível continua
sendo pego.

**3. O diagnóstico sobrevive de propósito.** `name`, `code` e `statusCode`
passam; o host da DSN e a palavra `Bearer` ficam. É o mesmo argumento que o
`redact.ts` já fazia sobre o 422 do Resend — sem `P1001` na frase, a linha não
diz o que aconteceu. E o serializer é **lista de permissão**: o `primaryError`
que o `ai.service` pendura na exceção do fallback é descartado, senão seria um
segundo erro serializado sem passar por redação nenhuma.

**4. Duas linhas de log por requisição viram uma.**
`disableRequestLogging: true` desliga o par `incoming request` / `request
completed` do Fastify — que saía inclusive em cada sonda do `/api/health` — e o
`onResponse` do `plugins/observability.ts`, que já calculava rota, status e
`elapsedTime`, passa a escrever a linha. **O nível casa com o status** (5xx →
`error`, 4xx → `warn`), que é o que torna `LOG_LEVEL=warn` uma opção real.

**5. Correlação sem alterar assinatura.** Um `AsyncLocalStorage` aberto por
`runPipeline` e lido pelo `mixin` do pino: os cinco avisos do `news-fetcher`, os
dois de cada provider de notícia e o retry do `ai-utils` passam a carregar o
`pipelineLogId` **três camadas abaixo**, sem que nenhuma função ganhe parâmetro.
A alternativa — passar um logger por essas camadas — é o que faz correlação
virar intenção: basta uma camada esquecer o argumento e o rastro some sem nada
acusar.

**6. `LOG_LEVEL`, com linha no `render.yaml` e no `.env.example`.** Ela fica
**sem `default` no schema**: com um default, "não configurado" e "configurado
como `info`" seriam indistinguíveis, e não haveria como pedir `LOG_LEVEL=debug`
numa suíte sob depuração.

**7. `no-console: 'error'` em `packages/eslint-config/node.js`.** A exceção que
permitia `warn` e `error` era exatamente por onde as 14 chamadas passavam.

#### Os dois achados da implementação, e nenhum estava no plano

**O tipo da instância fixa o `FastifyInstance` inteiro, e o erro sai a três
arquivos de distância.** `logger: baseLogger` com o tipo concreto que `pino()`
devolve faz o parâmetro de logger do `FastifyInstance` virar `pino.Logger` — e a
partir daí `registerDailyPipelineJob(app)`, que recebe o `FastifyInstance`
default, para de compilar com dez linhas de "types of property
`childLoggerFactory` are incompatible". **A correção é declarar o export como
`FastifyBaseLogger`**, que é a interface que o Fastify espera e tem tudo que este
projeto chama. A suíte inteira passava; só o `tsc` viu.

**Resolver o nível por `NODE_ENV !== 'test'` faz mock parcial de `env` acender o
logger.** Várias suítes fazem `vi.mock('../../src/config/env')` declarando só as
chaves de que precisam — `NODE_ENV` fica indefinido, e a comparação com `'test'`
dá falso. Medido: duas suítes de provider passaram a **despejar JSON no stdout
do CI**, com stack trace inteiro, sem que teste nenhum falhasse. A condição virou
**lista de permissão** (`info` só em `development` e `production`), e o comentário
diz por quê. É a armadilha do `env` lido na carga do módulo em mais uma forma: o
mock parcial não erra, ele mente por omissão.

#### A guarda

`apps/api/tests/security/secrets-in-logs.test.ts`, irmã do `pii-in-logs.test.ts`,
com três metades:

- **o segredo não sobrevive** — DSN, `Bearer`, e o valor literal dos sete
  segredos, alimentando o serializer **real**;
- **o diagnóstico sobrevive** — sem esta metade, um serializer que devolvesse
  string vazia passaria na primeira;
- **`console.*` não volta** — varredura estática de `src/`, com mapa de exceção
  que exige motivo escrito **e** que reprova exceção obsoleta.

**A varredura usa o parser do TypeScript, e a primeira versão dela é o primeiro
achado da revisão abaixo.** `ts.createSourceFile` mais uma visita procurando
`CallExpression` cujo alvo é o identificador `console` — exato, sem heurística de
comentário, string ou literal de regex. Há um teste alimentando a contagem com
as cinco formas (comentário de linha, de bloco, string, template, literal de
regex) e exigindo que **só** a chamada real apareça.

Mais `apps/api/tests/utils/logger.test.ts` (o `mixin` atravessa profundidade e
`await`, e não vaza para fora do run) e uma asserção no
`pipeline-degraded.test.ts` provando que `runPipeline` **abriu** o contexto —
sem ela o mixin funcionaria perfeitamente e nunca veria nada.

**As quatro guardas foram vistas reprovar**, nas duas direções (§2, princípio 5):
redação removida → cinco falhas; redação que apaga a frase inteira → o
`toContain('P1001')` cai; `console.warn` de volta no `src` → a metade estática e
o `eslint` reprovam; `pipelineContext.run` removido → `expected undefined to be
'log-1'`. E o `LOG_LEVEL` fora do `render.yaml` reprova no `env-parity.test.ts`
que já existia, que é o ponto de a variável ter linha no blueprint.

**868 → 892 testes na API** (63 → 65 suítes). Web inalterado em 618.

#### A revisão da própria fase, e ela achou o defeito na guarda

Feita depois do PR aberto e do CI verde, contra o próprio diff. **Três achados,
e o primeiro é do tipo que este projeto já catalogou cinco vezes — só que desta
vez estava na guarda recém-escrita.**

**1. A varredura de `console.*` passava verde sobre um `console.warn` real.**

O scanner de caracteres foi escrito justamente para evitar a armadilha
conhecida: um `replace(/\/\/.*$/gm, '')` apagaria a linha a partir do `//` de um
`'https://…'`. Ele tratava aspas como delimitador de string — e **a aspa dentro
de um literal de expressão regular** não é delimitador de nada:

```ts
.replace(/"/g, '&quot;')      // routes/dev/dashboard.ts:23
.replace(/'/g, '&#39;')       // services/newsletter.service.ts:27
```

O scanner via aquela `"` como abertura de string e consumia até a próxima, que
não vinha. **481 linhas do `src/` ficavam invisíveis** — 254 no `dashboard.ts` e
227 no `newsletter.service.ts`, os dois arquivos inteiros a partir do gatilho.
Medido: um `console.warn` acrescentado ao fim do `dashboard.ts` **passava na
guarda sem uma única falha**.

**A lição finalmente é outra, e é a que faltava.** As cinco vezes anteriores
terminaram em "leia melhor o texto": ler prosa corrida em vez de linha a linha,
tirar comentário antes do regex, olhar a coluna zero. Aqui não havia leitura
melhor a fazer — **distinguir literal de regex de uma divisão exige o token
anterior**, que é gramática e não caractere. Onde existe um parser de verdade,
use o parser: `ts.createSourceFile` responde exatamente o que a guarda pergunta,
e o `typescript` já era dependência de desenvolvimento da API. A guarda agora
conta `CallExpression` cujo alvo é o identificador `console`, e o teste de
regressão traz o literal de regex pelo nome.

**2. Nada guardava a fiação — só o serializer.** As 17 asserções do
`secrets-in-logs.test.ts` continuariam verdes se alguém devolvesse
`logger: baseLogger` a um booleano: o serializer seguiria correto, apenas não
seria chamado por ninguém, e o vazamento reabriria inteiro. Guarda nova em
`server-hardening.test.ts`.

> **E ela ensinou uma coisa sobre o Fastify no caminho:** `app.log` **não é** a
> instância passada, é um `child({ reqId })` dela — a primeira versão da
> asserção, por identidade, reprovou. O que atravessa o `child` são os
> serializers, então o que a guarda compara é
> `app.log[pino.symbols.serializersSym].err` com o `redactingErrSerializer`. Com
> `logger: true` ali estaria o `errSerializer` padrão do pino, que não redige
> nada — e é exatamente essa a diferença que importa.

**3. O vocabulário de níveis estava escrito duas vezes** — a tupla em
`utils/logger.ts` e os mesmos sete literais no `z.enum` do `config/env.ts`, que é
a lição do `13` dos feeds em forma nova. A tupla passou a morar no `env.ts` (é o
schema quem valida, e o logger já importa aquele arquivo — o caminho contrário
seria ciclo) e o `LogLevel` é derivado dela. De quebra saiu um `export` morto: o
`LOG_LEVELS` do logger não era lido por ninguém.

Junto, duas simplificações sem achado atrás: a linha de acesso repetia
`'request completed'` em três ramos (virou nível computado), e a varredura
recriava um `RegExp` a cada arquivo para escapar do `lastIndex` da flag `g` —
problema que sumiu com o parser.

**As duas guardas novas foram vistas reprovar**: `console.warn` no fim do
`dashboard.ts` → `expected [ 'routes/dev/dashboard.ts' ] to deeply equal []` (a
versão anterior passava); `logger: true` no `buildApp` → `expected [Function
errSerializer] to be [Function redactingErrSerializer]`.

#### O que fica pendente daqui

- **A DSN some do log a partir do próximo deploy, não retroativamente.** O que
  já está no stdout do Render continua lá até a retenção do plano expirar.
- ~~**A próxima é a Fase 2 (pipeline visível ao ADMIN)**~~ — **entregue em
  07/09/2026**, no item 49 logo abaixo. A seguinte é a **7a** (os `catch` vazios
  do BFF), última do bloco 1.

---

### 50. As telas de admin nunca estiveram em captura nenhuma ✅ 2026-09-07

> **Ferramenta, não fase.** Nasceu da revisão da Fase 2 e mora em
> `apps/web/scripts/capture-admin.mjs`.

O `capture-visual-baseline.mjs` cobre as rotas públicas e **exclui `/admin`**,
com o comentário que diz o porquê: *"exige sessão + role ADMIN (§30)"*. Essa
exclusão valia desde que a baseline existe — e **cinco das oito fases restantes
do plano de observabilidade trabalham ali**: a 5 cria a `/admin/security`, a 6 e
a 8 mexem na tela de detalhe que a Fase 2 acabou de entregar, a 9 põe uma
rosquinha na aba de segurança e a 11 um painel de fontes.

**O argumento é um número:** três dos seis achados da revisão da Fase 2 eram
defeitos **visíveis e sem sintoma de código**, e apareceram só porque um humano
mandou print — a caixa de aviso repetindo a falha que os cartões já mostravam, o
`"0 evento"` da regra de plural do pt-BR, e cinco horas idênticas num run de
706 ms.

#### As quatro decisões de segurança

1. **Nada mora no app.** Sem auto-login de desenvolvimento, sem rota de bypass,
   sem conta fixa: apagar o arquivo deixa o produto **bit a bit igual**. Atalho
   de autenticação dentro do app é a categoria **M10 (Extraneous
   Functionality)** da OWASP e o **CWE-489 (Active Debug Code)** — a classe que
   vaza porque depende de um `NODE_ENV` que um dia vem errado.
2. **Só localhost**, conferido antes de ler segredo nenhum (sai com código 2).
3. **O `NEXTAUTH_SECRET` local tem de diferir do de produção** — com o mesmo
   valor dos dois lados, o token forjado aqui **vale lá**. A checagem de host
   protege o script, não o token. Trocado em 07/09, junto do `AUTH_JWT_SECRET`.
4. **Saída gitignored, cookie de cinco minutos** — não os trinta dias que o
   helper do E2E usa por padrão.

#### A primeira execução de verdade achou quatro defeitos, todos na ferramenta

E os quatro só apareceram **olhando a imagem que ela produziu**, que é o
argumento dela feito contra ela mesma:

1. `[aria-expanded]` casava o **botão do menu mobile** (`md:hidden`), que a 1440
   nunca fica visível: o clique esperava 30 s e derrubava a execução. Passou a
   achar o expansor pelo **nome acessível**, o mesmo seletor do teste do
   componente.
2. Esperava **400 ms fixos** e fotografava — e a foto saiu com as quatro barras
   cinza do esqueleto, porque a consulta dos eventos vai navegador → BFF → API.
   Passou a esperar a lista dentro da região que o botão aberto nomeia em
   `aria-controls`.
3. **`fullPage` numa página de ~4.500 px é montada por rolagem**, e todo
   `sticky`/`fixed` é pintado na emenda: o masthead reaparecia no meio da tela e
   a bolha do devtools do TanStack Query flutuava sobre uma linha da lista.
4. A correção do 3 alcançava `.fixed` — e `.fixed` é **o skip link**, que se
   esconde por `-top-24`. Sem a fixação, ele caiu no fluxo e "Pular para o
   conteúdo" foi capturado como se fosse conteúdo da página.

#### O que ela fechou

**13/13 capturas** contra o painel da Fase 2, em 375 e 1440, claro e escuro, nos
dois idiomas — incluindo a `/admin/metrics`, que entrou em captura pela primeira
vez. E fechou o **375 px**, último item de verificação da Fase 2: cartões em duas
colunas, eventos por etapa com hora ao segundo, e o `<pre>` do contexto cortando
**dentro da própria caixa** sem esticar a página.

---

### 49. O pipeline falhava e o dono do produto não tinha onde ver ✅ 2026-09-07

> **Fase 2 do `docs/Newra-News-Observability-Plan.md` (§6) — PR 3 da ordem do
> §19.** A última do bloco 1 que não é de cliente, e a primeira que entrega
> tela.

#### O inventário, reconferido antes de abrir (a regra do §19)

| Achado escrito no plano | Estado em 07/09/2026 |
|---|---|
| O dado do pipeline existe e só o `JOB_SECRET` o alcança | confirmado — `PipelineLog` + `PipelineEvent` desde a Fase 9, servidos por `GET /api/dev/logs` e pelo `/dev/dashboard`, os dois atrás do segredo |
| Nenhuma superfície com sessão mostra run nenhum | confirmado — a `/admin` tinha o botão de disparo e a lista de notícias; a `/admin/metrics` mostra agregados do dia, nunca uma execução |
| `getDevLogs`/`getDevLogDetail` servem verbatim | confirmado — nenhuma linha dos dois serviços mudou neste PR |
| O `shared-type-contract.test.ts` isenta os dois schemas | confirmado — duas linhas, com o motivo `'painel dev, fora do produto'`. **Saíram**, e é a guarda dizendo o que fazer |

#### O que entrou

**1. `GET /api/admin/pipeline/runs` e `/runs/:pipelineId` — zero tabela nova,
zero consulta nova.** `routes/admin/pipeline.ts` chama os mesmos
`getDevLogs`/`getDevLogDetail`, reusa `devLogsQuerySchema` e serve os mesmos
dois schemas de resposta. **O que muda é a porta:** sessão com `role: ADMIN` em
vez de segredo.

**2. O prefixo `/api/admin` é uma garantia estrutural, não um hábito por rota.**
O `authPlugin` e um `preHandler` com `requireAdmin` registram **uma vez no
grupo** — rota nova ali nasce protegida sem ninguém lembrar de nada. É o gêmeo,
do lado da API, do que o `admin/layout.tsx` faz do lado do web. Efeito colateral
bom: o caminho do BFF e o da API passaram a ter o mesmo nome.

**3. O `/api/dev/*` e o `/dev/dashboard` ficam intactos, e é decisão.** Acesso
por segredo é o caminho que funciona **quando não há sessão** — e isso importa
mais justamente quando o que quebrou é o provedor de sessão.

**4. Os três painéis entram na `/admin`, sem rota nova.** O último run em
cartões (status, etapa da falha, duração, notícias coletadas, mais a mensagem do
erro); as últimas 20 execuções em lista com pílula de status; e o detalhe como
**linha expansível**, com os ~19 `PipelineEvent` agrupados por etapa, coloridos
por nível e o `context` atrás de um `<details>`. Rota `/admin/pipeline` custaria
linha na matriz de estados, chave nos dois arquivos de mensagem e
`alternatesFor` — e contradiria as três abas do §4.1 do plano. O
`toHaveLength(15)` de `state-matrix.test.ts` fica em 15.

**5. Os tipos entraram em `packages/types/src/pipeline.ts` e as duas exceções
saíram.** `PipelineRunSummary`, `PipelineRunEvent`, `PipelineRuns`,
`PipelineRunsResponse` e `PipelineRunDetail`, com `assertContract` ao lado dos
schemas.

#### As guardas

| Guarda | O que trava |
|---|---|
| `authorization-matrix.test.ts` — `Fase 2 — o prefixo /api/admin` | enumera o `printRoutes()`, filtra o prefixo e exige `access: 'admin'` de cada rota; uma segunda asserção exige que o filtro **encontre alguma coisa** |
| `admin-pipeline.test.ts` — `as duas portas devolvem exatamente a mesma coisa` | injeta nas duas rotas e compara os corpos. "Zero consulta nova" deixa de ser comentário |
| `shared-type-contract.test.ts` | sem as duas exceções, as respostas exigem contrato com `packages/types` |
| `api-docs-drift.test.ts` | as duas rotas em `docs/api.md` |
| `pipeline-runs.test.tsx` — `reads durationSeconds as seconds` | a armadilha 8 do §17, como asserção |

**As duas primeiras foram vistas reprovar antes de existir código**, e nas duas
direções: com o prefixo vazio, a asserção de não-vazio caiu; com a linha da
matriz dizendo `'session'`, a de admin-only caiu; e removendo o `preHandler` do
grupo, quatro asserções caíram nas duas suítes.

#### Os dois achados da implementação

**O primeiro é sobre a unidade, e é a armadilha 8 do §17 encontrada na hora de
escrever a tela:** `DevLogSummary.durationSeconds` é **segundo** e
`formatPipelineDuration` recebe **milissegundo**, porque o campo homônimo do
dashboard (`pipelineDuration`) é `Date.now() - startedAt`. Passar um pelo outro
renderiza **"45 ms" para um run de 45 s** — sem erro de tipo, sem aviso, e
plausível o bastante para ninguém desconfiar. A saída foi `formatRunDuration`,
um nome que diz a unidade que recebe, e uma asserção que reprova a troca.

**O segundo é a família do "mock parcial mente por omissão", agora do lado do
web.** O `admin-panel.test.tsx` mocka `@/lib/queries` declarando só os três
hooks que conhecia; com o `<PipelineRuns />` dentro do painel, o componente
chamou `undefined()` e **nove asserções caíram por um motivo que nada tinha a
ver com o que elas medem**. É o mesmo defeito que o `vi.mock` de `env` produziu
na Fase 1, na outra ponta do monorepo: mock parcial não erra, ele mente sobre o
que não declara.

**E uma decisão pequena que a suíte forçou:** `usePipelineRunDetail` nasceu com
`enabled: pipelineId !== null`, e o teste mostrou que o hook **nunca é chamado**
antes do clique — a linha expandida só monta o componente que o dispara. O
`enabled` era um controle sem consequência, protegendo um caso que não existe.
Saiu.

#### A revisão do próprio diff, e o que ela achou

O passo do ritual que a Fase 1 provou valer. **Seis achados, todos na tela — e
nenhum tinha sintoma de código:** build, lint, `tsc` e as 12 asserções do
componente passavam por cima dos quatro.

1. **Duas caixas vermelhas sobre o mesmo run.** `recentErrors` inclui o último
   run quando ele falhou, então a tela empilhava a mensagem do erro e, logo
   abaixo, um aviso com a mesma hora dizendo que "1 execução falhou". O teste
   que existia usava um último run **bem-sucedido**, e por isso nunca exercitou
   o caso — que é o caso normal quando algo está quebrado. Hoje o aviso conta só
   as falhas que os cartões **não** mostram, e há teste para as duas direções.
2. **`errorDetail` atravessava a rede para ser jogado fora.** `provider` e
   `statusCode` chegavam e a tela mostrava só a mensagem — a mesma classe do
   defeito que o `response-schema-contract` existe para pegar, um degrau adiante
   (o schema declarava, o consumidor ignorava). Hoje sai "Origem: Gemini · HTTP
   503", com estreitamento campo a campo, porque coluna `Json` não tem tipo.
3. **`role='alert'` sobre conteúdo.** A mensagem de erro de um run é conteúdo
   presente na primeira renderização, não estado que mudou: marcada como
   `alert`, o leitor de tela **interrompe a leitura** ao abrir a página. Saiu.
   Os dois que ficaram são falha de carregamento, que é o uso certo — e é o que
   o resto do projeto faz.
4. **Um comentário que descrevia comportamento inexistente** (achado ainda antes
   do primeiro push): dizia que o disparo do pipeline invalida a lista de runs, e
   ninguém invalidava nada. Corrigido com a invalidação de verdade e teste.
   Junto dele, um segundo comentário **errado sobre o próprio dado**: dizia que
   `pipelineKeys` fica "fora de `adminKeys`", quando `['admin', 'pipeline']` é
   subárvore de `['admin']` e seria varrida por uma invalidação daquele prefixo.

5. **"0 evento", achado abrindo a tela pela primeira vez.** A regra de plural do
   pt-BR no CLDR faz `0` cair na categoria **`one`** (`i = 0..1`), então
   `{count, plural, one {# evento} other {# eventos}}` renderiza **"0 evento"** —
   correto pela regra e errado para quem lê. O run de 16/08 01:39 morreu antes de
   emitir evento nenhum, e a suíte só tinha fixture com 19. Hoje há o caso
   explícito `=0` ("sem eventos"), nos dois idiomas, com teste.

6. **A hora de cada evento era a mesma string, cinco vezes.**
   `formatDateTime` para no minuto, e um run acontece em **segundos**: as cinco
   etapas do run de 16/08 caíram entre 11:00:06,607 e 11:00:07,314 — 706 ms —,
   então a coluna imprimia "16 de ago. de 2026, 08:00" em toda linha, debaixo de
   um cabeçalho que já dizia a mesma data e a mesma hora. Informação zero,
   ocupando espaço. Hoje é `formatEventTime`: **segundos, e sem a data**. Com
   ela, a coluna volta a responder o que existe para responder — onde o run
   gastou o tempo, e aqui que ele fez tudo em menos de um segundo e morreu.

**A lição de fluxo é a 1, a 3, a 5 e a 6 juntas: teste de componente escrito
pelo autor tende a montar o cenário que ele tinha em mente.** O caso "último run falhou" é
o estado em que alguém realmente abre esta tela, e era o único que nenhuma
asserção cobria; o `eventCount: 0` e a hora repetida são os outros dois, e os
três só apareceram com o painel na frente dos olhos. **Três dos seis achados
desta revisão vieram de olhar a tela, e nenhum deles tinha teste possível antes
de alguém saber que existiam.** Ao escrever suíte de tela, pergunte **em que estado ela vai ser
aberta de verdade** antes de escolher o fixture.

#### Números

**920 testes na API (66 suítes)** — eram 892 em 65 — e **652 no web (70
suítes)**, que eram 618 em 67. Total **1.572 em 136 suítes**.

#### O que fica pendente daqui

- **Sem `refetchInterval` na área de admin, e é decisão medida.** Aba deixada
  aberta com polling é tráfego constante contra um plano que cobra tempo ligado
  — o free do Render dá 750 h/mês, e a API já foi suspensa uma vez por isso, em
  29/08/2026. O pipeline roda uma vez por dia. **Gatilho para reabrir:** o dia em
  que houver mais de um run diário.
- ~~**A leitura da tela**~~ — **fechada em 07/09**, e foi ela que produziu três
  dos seis achados. O painel foi lido com sessão de admin contra o banco local
  (quatro runs `FAILED`, 15 eventos) em **375 e 1440, claro e escuro, nos dois
  idiomas**, pela ferramenta de captura que nasceu deste PR
  (`apps/web/scripts/capture-admin.mjs`, PR #158). No 375 os cartões caem em
  duas colunas, os eventos por etapa saem com hora ao segundo, e o `<pre>` do
  contexto **corta dentro da própria caixa** sem esticar a página.
- **O que continua aberto é a leitura contra o acervo de produção**, como a tela
  de métricas da Fase 11: dado local é de agosto e todo run falhou no mesmo
  ponto, então estados como `RUNNING` e um run bem-sucedido de 19 eventos ainda
  não foram vistos. Isso é passo do ritual pós-promoção, não pendência de
  código.
- **O smoke passou a medir as duas portas novas**, e é a única parte do ritual
  que alcança esta área **sem depender dos quatro segredos**:
  `/api/admin/pipeline/runs` e `/runs/:pipelineId` entraram na lista de rotas de
  BFF que respondem 401 anônimo (`e2e/authorization.spec.ts`). Os fluxos **com**
  sessão continuam pulados. **29 → 31 specs.**

  > **E aí apareceu a família do `13` feeds, intacta** — resolvida no mesmo PR,
  > e a correção **não foi guardar o número: foi parar de escrevê-lo.**
  > Contagem de *testes* é volátil (muda a cada asserção acrescentada) e não
  > informa quem lê; o que informa é **quais fluxos** o smoke cobre, e isso é
  > derivável, porque há **um arquivo de spec por fluxo**. Os cinco arquivos
  > vivos passaram a nomear os fluxos — visitante, acervo, conta, newsletter e
  > autorização — em vez de contar specs, e
  > `apps/web/tests/lib/e2e-flows.test.ts` exige uma entrada por
  > `e2e/*.spec.ts` e que cada documento vivo nomeie cada fluxo. Vista reprovar
  > nas duas direções: spec novo sem linha declarada, e `README` que deixou de
  > nomear um fluxo.
  >
  > **Não há varredura proibindo um número novo em prosa, e é decisão:** o
  > `CLAUDE.md` guarda o registro datado da Fase 11, que cita a contagem da
  > estreia — um regex numérico reprovaria sobre ele, que é a quinta ocorrência
  > da família em que a guarda vê caractere e não intenção. O `feed-count-drift`
  > já pagou essa conta uma vez.

- ~~**`PipelineLog` fora do `response-schema-contract`**~~ — **fechado no mesmo
  PR.** A guarda enumerava as colunas de `Article`, `News` e `BriefingSource` e
  exigia campo no schema de resposta ou motivo escrito; as duas tabelas do
  pipeline estavam fora dela, então **coluna nova em `PipelineLog` não era
  cobrada por nada** — e esta fase é justamente a que pôs uma tela de produto em
  cima daquela tabela. `PipelineLog` não omite nada (as nove colunas estão no
  `devLogSummarySchema`, que ainda acrescenta `durationSeconds` e `eventCount`);
  `PipelineEvent` omite `pipelineLogId`, o caso idêntico ao
  `BriefingSource.articleId`, com o mesmo motivo escrito.

  > **A suspeita inicial estava errada, e conferir custou um `grep`.** A primeira
  > leitura foi "isto colide com a Fase 5, que remove `aiTokensUsed` por
  > migration" — só que `aiTokensUsed` e `aiProvider` vivem em **`DailyMetric`**,
  > não em `PipelineLog`. Não havia colisão, e a dívida era de quinze linhas.
  > Adiar por colisão suposta é como dívida barata vira dívida velha.
- **A próxima era a Fase 7a** (§11.1, os `catch` vazios do BFF), a última do
  bloco 1 — **fechada em 07/09/2026**, item **51**. Com ela o bloco 1 acabou, e
  começa a espinha: 3 → 4 → 5.

---

### 51. Todo `catch` do BFF era vazio, e a Vercel não tinha onde contar isso ✅ 2026-09-07

> **Fase 7a do `docs/Newra-News-Observability-Plan.md` (§11.1) — PR 4 da ordem
> do §19, e a que fecha o bloco 1.** Depois dela começa a espinha: 3 → 4 → 5.

#### O inventário, reconferido antes de abrir (a regra do §19)

| Achado escrito no plano | Estado em 07/09/2026 |
|---|---|
| "Todo `catch` do BFF é vazio" | confirmado, e o parser deu o número: **quatro** cláusulas `catch` em `app/api/**` + `api-proxy.ts`, **zero** registrando qualquer coisa |
| O `api-proxy.ts` já tem o `requestId` em escopo no `catch` | confirmado — e ver a ressalva abaixo, que é achado próprio |
| `ApiError.cause` documentado "para o log do servidor", e ninguém o lê | confirmado — nenhum leitor no repositório inteiro |
| O log de função da Vercel é o log daqui | confirmado — não há pino, não há Render, não há processo de longa duração deste lado |

#### O que entrou

`apps/web/lib/log-server-error.ts` — uma linha JSON em stderr, **na forma que o
pino já escreve do lado da API** (`level` numérico, `time` em ms, o erro sob
`err`). Não é cosmética: com as duas metades da costura no mesmo formato, uma
consulta só lê as duas.

Os três `catch` que viram status agora escrevem: `bff.proxy` (com `requestId`,
`path` e `method`), `bff.events` e `cron.daily-news` (com `warmed`). O quarto —
o do `warmApi` — fica de fora **com a exceção escrita**: ali falhar é o caminho
normal, e logar cada tentativa é como se ensina alguém a ignorar o log.

#### Os três achados, e nenhum estava no plano

- **O `requestId` é `null` em toda requisição real, e o plano dizia o
  contrário.** O §11.1 afirma que logar aqui é o que faz o `x-request-id` pagar
  no caminho da falha. Ele paga **quando existe um id** — e quem chama o BFF é o
  navegador, que não manda o cabeçalho; a decisão de não inventar um está
  guardada em `bff-seam.test.ts`, com o argumento certo para o caminho do
  sucesso (quem gera é a API, e ela devolve). **Só que na falha não há resposta
  da API**, então não há id nenhum a devolver. O campo ficou, porque é onde o id
  entra quando a §11.2 der ao cliente algo para reportar — e o comentário no
  código diz isso em vez de repetir a promessa do plano.
- **O `cause` é o que salva o caso mais comum, e o plano só citava metade do
  motivo.** Ele nomeia o `ApiError.cause`; o que pesa mais é o undici, que lança
  `TypeError: fetch failed` — três palavras que não dizem nada. `ECONNREFUSED`,
  `ENOTFOUND`, `UND_ERR_CONNECT_TIMEOUT` estão **só** no `cause`. Sem seguir a
  cadeia, este log registraria uma frase inútil justamente para o caso que ele
  existe para explicar.
- **A lista de segredos do plano estava incompleta.** O §11.1 manda mascarar
  três (`AUTH_JWT_SECRET`, `CRON_SECRET`, `NEXTAUTH_SECRET`); o `.env.example`
  declara **seis** — faltavam `BACKEND_JOB_SECRET`, `GOOGLE_CLIENT_SECRET` e
  `GITHUB_CLIENT_SECRET`. O primeiro é o que viaja no `Authorization: Bearer` da
  rota do cron, que é **um dos três `catch` desta fase**. A lista deixou de ser
  digitada e passou a ser derivada: a guarda lê o `.env.example` e reprova
  segredo novo sem linha na redação.

#### O que a revisão do próprio diff achou

- **Um comentário meu afirmando o que o código não fazia** — a mesma família do
  achado da Fase 2. Ele dizia que a guarda exercita o coletor pelo *mesmo
  caminho de código* ("uma cópia simplificada provaria que a cópia funciona"), e
  logo abaixo havia **a cópia**. Virou uma função só, usada pelos dois.
- **O contexto podia sequestrar campo reservado.** Espalhado depois de `scope`,
  uma chave `scope` no contexto trocaria o nome do caminho que falhou, e a linha
  mentiria sobre a própria origem sem nada acusar. Os reservados passaram para o
  fim do literal, com asserção.

#### A guarda achou um defeito de fronteira que já existia

O `trust-boundary.test.ts` reprovou o arquivo novo — corretamente, porque ele
cita `AUTH_JWT_SECRET`. Só que a lista chamava-se "os únicos módulos autorizados
a **assinar** com o segredo", e o redator faz o oposto: lê o valor **para tirá-lo
do log**. Pôr o nome dele na mesma lista teria feito ela significar "arquivos que
mencionam o segredo", e a pergunta que ela existe para responder — *quem pode
assinar?* — perderia resposta. A lista virou duas (`SECRET_SIGNERS` e
`SECRET_REDACTORS`), a varredura continua sendo uma só, e **nasceu a asserção que
faltava**: só os três signatários chamam `signAuthJwt`. Antes, entrar na lista
dava as duas permissões de uma vez.

#### Guardas

`apps/web/tests/lib/bff-error-log.test.ts`, e as quatro perguntas que ela faz:

1. **nenhum `catch` do BFF sem log** — pelo `ts.createSourceFile`, nunca por
   regex (armadilha 27 do §17). A chave da exceção é `<arquivo>#<função>`, não a
   linha, que apodrece a cada edição que passa perto. `.catch(() => null)` não
   entra na conta de propósito: não é `CatchClause`, e o desfecho daqueles três
   é o corpo da resposta, que o `bff-seam.test.ts` já cobra;
2. **a redação cobre o `.env.example` inteiro**, e as duas listas de segredo
   (esta e a da API) **não podem ficar iguais** — é a prosa do §11.1 ("irmão, não
   duplicata") escrita como asserção, em vez de um pedido para não deduplicar;
3. **a fiação** (armadilha 28): os três `catch` chamam o logger de verdade, com
   os campos certos, e o caminho feliz não escreve nada;
4. **nunca derruba o caminho que observa** (princípio 1 do §2), e o logger
   **não alcança o navegador** — `lib/api.ts` viaja para o cliente pelo
   `subscribe-form.tsx`, então um import de lá poria `process.stderr` no bundle.

**As quatro direções foram vistas reprovando**, uma a uma: `catch` sem log,
segredo novo fora da lista, as duas listas fundidas, e o logger importado de um
componente de cliente. Mais a quinta, depois do refactor da revisão.

#### O que ficou de fora, e está escrito

O `getRelatedNews` do `lib/api.ts` continua devolvendo `[]` em qualquer falha,
sem registrar nada — o bloco "leia também" some sem sintoma. Ele **não** entra
aqui porque `lib/api.ts` é compartilhado com o navegador; fechá-lo pede um logger
que saiba onde está rodando, que é trabalho da §11.2/§11.3. Há teste marcando a
dívida, e ele reprova no dia em que ela for paga.

**652 → 680 testes no web** (70 → 71 suítes); a API fica em 920. Cobertura do web
subiu de 72,79% para **74,01% stmts · 90,22% branch · 73,15% funcs**, com o
módulo novo em 98,97%.

---

### 52. A verificação pós-merge da Fase 7a: a guarda não alcançava uma rota, e o gate de segredo não varre merge ✅ 2026-09-07

> Auditoria do merge do PR #160 na `dev`. **O item 39 fez o mesmo depois da Fase
> 12 e achou um defeito próprio; este fez o mesmo e achou três.** O padrão já é
> regra: ler o que foi entregue **depois** de mergeado acha o que a revisão do
> diff não acha, porque muda a pergunta de *"o código está certo?"* para *"o que
> ficou de fora?"*.

#### O que estava certo

A árvore mergeada é **bit a bit igual** à versão revisada (o `git diff` entre o
commit de merge e o squash local sai vazio), e a suíte roda verde contra ela:
**920 na API, 680 no web**. Nada do que a fase prometeu ficou pelo caminho.

#### Achado 1 — a guarda varria um diretório, e a pergunta não era essa

`BFF_PATHS` listava `app/api` + `api-proxy.ts`. Só que **a
`app/news-sitemap.xml/route.ts` é a única rota deste app que não mora sob
`api/`** — e ela chama a API, engolia as duas falhas em silêncio, e é justamente
a que o Google Notícias lê logo depois de a matéria sair.

**O defeito não era o `catch`; era o alcance da guarda.** Lista de diretório
responde *"o que eu lembrei de olhar"*, e a pergunta certa é *"o que é uma
rota"*. Hoje a varredura é `app/` inteiro filtrado por `route.tsx?`, e foi vista
reprovando sobre um `catch` novo naquele arquivo.

> A degradação **não** mudou, e é bom dizer por quê: devolver documento vazio em
> vez de 500 continua certo — sitemap que responde erro sai do rodízio de leitura
> do buscador. O que faltava era distinguir *"nada novo em 48 h"* de *"a API não
> respondeu"*, que até aqui eram bit a bit iguais para quem olhasse a resposta.

#### Achado 2 — o modo de falha mais caro do proxy era o único fora do `try`

`signAuthJwt` lança quando `AUTH_JWT_SECRET` não está configurado, e a Fase 7a
deixou essa chamada **acima** do `try`. Ou seja: a falha que derruba **toda**
rota de conta e de admin de uma vez era a única sem linha de log, num PR cujo
objetivo era exatamente acabar com isso. É a armadilha 6 do §17 — variável
ausente falhando em silêncio na produção, a história do próprio
`AUTH_JWT_SECRET`.

A correção **loga e relança**: o status não muda, porque trocar a exceção por um
502 mentiria (a API está de pé) e por um 500 próprio seria a fase de
observabilidade alterando o caminho que observa — o princípio 1 do §2. A
asserção é dupla, sobre o log **e** sobre o relance.

#### Achado 3 — o Gitleaks não varre o que entra por merge, e isso foi medido

O PR #160 foi reprovado **duas vezes** pelo Gitleaks sobre um valor de fixture, e
o push do merge na `dev` passou **verde em 14 s**. Não foi correção: o scan de
`push` da action roda com `--no-merges --first-parent`, e o intervalo
`c6394b1^..0ddf5aa` por primeiro-pai contém **só o commit de merge**, que o
`--no-merges` descarta. **Zero commits varridos**, e o log diz `no leaks found`.

Conferido com `git log --no-merges --first-parent c6394b1^..0ddf5aa` (vazio)
contra `git log --no-merges c6394b1^..0ddf5aa` (os dois commits).

**A consequência é geral e não tem nada de específico deste PR:** todo conteúdo
que entra na `dev` ou na `main` por merge escapa da varredura de `push`. Enquanto
o gate de PR estiver verde isso não custa nada — ele já viu o mesmo diff. **O
buraco abre no primeiro merge feito com o Gitleaks vermelho**, que é exatamente o
que aconteceu aqui. Ficou como dívida com gatilho no §16 do plano, porque mexer
no `gitleaks.yml` é política de esteira (Fase 10) e não item de fase de produto.

> **O valor em questão nunca foi segredo** — era `'segredo-do-cron-1234'`, uma
> fixture de teste, e a árvore atual não a contém. Não há nada a rotacionar. O
> que fica é o buraco no gate, não um vazamento.

#### O que mais foi conferido, e está em ordem

- **contagens**: 920 + 680 = 1.600 em 137 suítes, batendo com o que o `CLAUDE.md`
  afirma;
- **as duas listas de segredo** seguem disjuntas nas duas direções;
- **nenhuma referência obsoleta** a "a próxima é a Fase 7a" sobrou nos documentos
  — e a que existia no item 49 foi reescrita, junto com um separador `---`
  duplicado que a inserção do item 51 deixou para trás;
- **a cobertura do `CLAUDE.md`** estava datada de 31/08 e foi remedida.

**680 → 682 testes no web.**

---

### 53. Duas *critical* do `next` reprovaram o CI, e a medição disse onde elas param ✅ 2026-09-09

> **Não é fase — é o `pnpm audit` da Fase 10 fazendo o que foi construído para
> fazer.** O CI da `dev` ficou vermelho no push do merge do PR #161, e **não era
> o código mergeado**: Test, Lint e typecheck passaram. Reprovou o passo
> *Audit de dependências de produção*.

#### O que apareceu

Duas advisories **critical** no `next@14.2.35`, publicadas entre o PR #161 passar
(07/09) e o merge dele (09/09). As 18 *high* seguiram silenciadas normalmente.

| Advisory | O que é | Corrigida em |
|---|---|---|
| GHSA-p293-qw3h-jr36 · 9.0 | travessia de caminho → RCE | 15.5.24 (sem backport 14.x) |
| GHSA-2xp9-vwfh-vxw4 · 9.5 | `libheif` do `sharp` ao otimizar AVIF → RCE | 15.5.24 (sem backport 14.x) |

#### A primeira foi leitura; a segunda teve de ser medida

A do Windows é leitura da própria advisory: ela diz **exclusivamente** *Windows
filesystem*, e o web é publicado só na Vercel (Linux) — o `render.yaml` declara um
serviço, que é a API.

**A do AVIF não dava para resolver lendo**, e vale dizer por quê: a configuração
deste projeto é justamente a que a tornaria alcançável. O `remotePatterns` aceita
`hostname: '**'` — decisão medida e escrita na Fase 10 —, então uma requisição não
autenticada escolhe a URL que o otimizador vai buscar. E **`formats:
['image/webp']` não protege**: aquilo decide o formato de **saída**, e a advisory
é sobre **decodificar** AVIF na entrada. O reflexo de responder "temos só WebP,
está tudo bem" seria errado.

Quatro sinais independentes, todos medidos em 09/09:

1. **`sharp` ausente** do `pnpm-lock.yaml` e do `node_modules` — o `libheif`
   vulnerável não está no artefato publicado;
2. `X-Vercel-Error: OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED` — erro de
   **plataforma**; o otimizador do Next não devolve 402;
3. `/_next/image` responde **sem** `X-Matched-Path`, que a `/pt-BR` traz — a
   requisição não foi roteada para a app;
4. `X-Vercel-Id: gru1::…` contra `gru1::iad1::…` na rota da app — um salto contra
   dois: nunca chegou à região da função.

Somando o `next.config.js` sem `loader` e sem `output: standalone`: **o caminho
`next → sharp → libheif` não existe neste deploy.** O `pnpm audit` casou por faixa
de versão, que é o que ele sabe fazer.

#### O achado que a medição trouxe de brinde, e é o mais urgente

O sinal 2 acima **não é sobre a advisory**. `OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED`
significa que a **cota de otimização de imagem da Vercel estourou**: todo
`/_next/image` responde **402**, em três larguras e duas origens testadas. A home
responde 200 e as imagens de origem servem normalmente — o que morreu é o
otimizador. Como o `SafeImage` **degrada sem gritar**, o site está no ar com o
placeholder de marca no lugar das fotos, **sem erro em lugar nenhum**.

É exatamente o gatilho que o `next.config.js` já previa por escrito. Ele disparou,
e ninguém soube — a mesma família do keep-alive e da suspensão de 29/08: **plano
gratuito que cobra uso avisa pelo produto quebrado, não por alerta.**

> **E os dois problemas se cruzam.** A saída documentada para o estouro de cota é
> *"servir a imagem por um proxy próprio"* — o que traz `sharp`/`libheif` para
> dentro da árvore e **reabre a GHSA-2xp9-vwfh-vxw4**. Está escrito como gatilho
> na linha dela: resolver a cota por esse caminho faz o `next@15` deixar de ser
> dívida e virar pré-requisito.

#### O que entrou

As duas linhas em `pnpm.auditConfig.ignoreGhsas` + `docs/security-advisories.md`,
com motivo, data e gatilho, mais a seção que registra **como** o alcance da
segunda foi medido — porque ela é a única das vinte cujo "não alcança" não sai da
leitura do código.

**E uma guarda nova, que é o `13` dos feeds nesta tabela.** O documento afirma
**duas vezes** quantas advisories estão silenciadas, e as duas frases estão em
parágrafos que ninguém abre ao acrescentar uma linha — quem acrescenta mexe na
tabela, quinze linhas abaixo. Neste PR as duas diziam 18 enquanto a lista ia para
20. Agora o `workflow-hardening.test.ts` deriva as duas contagens da lista, e o
par de regex é explícito de propósito: casar "qualquer número em negrito" pegaria
o `35` da árvore inteira e o `10 do next` do agrupamento, que são outras
contagens. **Vista reprovando nas duas direções** — prosa fora de sincronia, e
GHSA sem linha no documento.

**920 → 921 testes na API.**

---

### 54. A cota de imagem estourou porque cada foto era oferecida em dez tamanhos ✅ 2026-09-09

> Continuação direta do item 53: o 402 apareceu **medindo uma advisory**, e este
> item é o conserto. **Decisão do dono: continuar no plano Hobby** — o que é
> legítimo, porque a restrição do Hobby é a **uso comercial**, e isto é
> portfólio.

#### O número, confirmado no painel

**5.119 transformações em 30 dias** contra as **5.000/mês** incluídas — estouro
de 2,4%. A conta é por **cache MISS**, e imagem de notícia troca todo dia: aqui
o MISS é o caso normal, não a exceção.

> **E o gráfico desmente a explicação preguiçosa.** O reflexo seria "o site
> ficou popular"; os picos de 600–960 num dia caem em **28–30/08, dias sem um
> único commit**, e o `git log` do período mostra isso. Não dá para atribuir a
> origem daqui — o painel de Observability da Vercel é quem quebra por
> referrer — então isto fica **sem conclusão de propósito**, em vez de virar uma
> teoria bonita sobre tooling ou sobre crawler.

#### O multiplicador não era tráfego, era a escada

Medido no HTML da home no mesmo dia: **29 imagens de origem distintas** gerando
**279 alvos distintos** (imagem × largura) nos `srcset` — **~9,6 larguras por
imagem**. Cada foto nova era oferecida em dez tamanhos, e bastava um visitante de
cada resolução para pagar dez transformações pela mesma imagem.

#### O corte, conferido degrau a degrau

`deviceSizes` de **6 para 4** e `imageSizes` de **6 para 5**, e a escolha saiu dos
`sizes` que existem no código, não de arredondar:

| Pedido real | Antes | Agora |
|---|---|---|
| 375 × 2 = 750 (mobile 2x) | 750 | 828 (+10% de bytes) |
| 414 × 2 = 828 | 828 | 828 |
| 390 × 3 = 1170 (Android 3x) | 1200 | 1200 |
| 768 × 2 = 1536 (tablet 2x) | 1920 | 1920 |
| 800 px do `hero-story` acima de 1280 | 828 | 828 |

**Só o primeiro degrau mudou, e em 10% de bytes.** Cortar para três — tirando o
1200 — jogaria o Android 3x direto no 1920, que é **pagar LCP para economizar
cota**, a troca errada num projeto que tem gate de Lighthouse ≥ 90.

O `minimumCacheTTL` foi de 30 para **31 dias**: com o TTL empatando com a
retenção de `News`, a variante podia expirar **no último dia de vida da matéria**
e ser transformada de novo para servir uma página que sai do ar em seguida. É
também o número que a documentação da Vercel recomenda.

#### O que **não** foi feito, e por quê

- **`unoptimized: true`** resolveria em uma linha e de graça — e a medição da
  própria Fase 10 diz por que não: **a origem de uma imagem pesa 2,8 MB**.
  Serviria isso cru para o mobile e arriscaria o gate de Lighthouse.
- **Proxy próprio de imagem** é a saída que o `next.config.js` já documentava
  para este gatilho, e ela **ficou mais cara em 09/09**: traz `sharp`/`libheif`
  para a árvore e **reabre a GHSA-2xp9-vwfh-vxw4** (item 53).
- **`images.qualities`**, que a documentação da Vercel lista como alavanca, **só
  existe do Next 15 em diante**. Não dá aqui.

#### Guardas

O `image-optimizer.test.ts` já travava o teto em `<= 6`; passou a travar em
**`<= 4`**, porque devolver um degrau é **gratuito na tela e caro na cota** — a
forma exata de mudança que volta sem ninguém notar, que é o motivo de aquele
arquivo existir. Entrou também uma asserção nova: **o TTL tem de passar da
retenção de `News`**, derivada dos 30 dias que o cleanup aplica, para os dois não
voltarem a empatar. **As duas foram vistas reprovando.**

#### O que continua aberto

A cota **só zera na virada do período de faturamento** — até lá o site segue sem
foto, e não há o que mergear que mude isso. E o aviso de cota da Vercel precisa
chegar a alguém: **é a terceira vez** que este projeto descobre um teto de plano
gratuito pelo produto quebrado (keep-alive, suspensão de 29/08, agora a imagem).
Se estourar de novo depois do corte, a resposta honesta é o **Pro**.

**682 → 683 testes no web.**

---

### 55. Auditoria da sessão: a promoção pausada deixou a `main` com um `.gitignore` velho ✅ 2026-09-09

> Varredura do que os itens **51 a 54** deixaram (Fase 7a, o pós-merge dela, as
> duas *critical* do `next` e a cota de imagem). **As contagens e os documentos
> estão em ordem**; o que apareceu foi um efeito colateral da política de
> promoção que ninguém tinha escrito, e uma duplicação antiga.

#### O que foi conferido e está certo

- **1.604 testes em 137 suítes** (921 API + 683 web), batendo com o `CLAUDE.md`;
- nenhuma referência obsoleta a "a próxima é a Fase 7a" sobrou;
- as duas contagens do `docs/security-advisories.md` seguem derivadas da lista
  (guarda do item 53);
- o `next.config.js` deixou de afirmar o "**6**" que o item 54 tornou falso, e o
  `apps/web/CLAUDE.md` cita os três limites **sem número**, então não envelheceu.

#### Achado 1 — a `main` está com 3,5 MB de captura que a ferramenta declara não versionar

`apps/web/.admin-captures/` tem **13 PNGs, 3,5 MB, versionados na `main`** — e o
`capture-admin.mjs` diz, por escrito, *"o que sai daqui não é versionado"*. Nada
no repositório os referencia.

**Como entraram:** no commit `b94ec6c` (*"chore: atualiza a URL do LinkedIn"*),
que pretendia mudar **duas linhas** de README. O `git add -A` levou o resto junto
porque **a `main` não tem a linha do `.gitignore` que os ignora** — ela nasceu no
PR #158, vive na `dev`, e **espera a promoção**.

> **É a primeira consequência da promoção pausada que morde, e ela generaliza:**
> enquanto a `dev` não promove, **a `main` roda com um `.gitignore` mais velho**,
> e toda branch cortada da `main` fica sem as regras de ignore que a `dev` já
> tem. O sintoma não é erro — é arquivo entrando de carona num commit sobre
> outro assunto.

**Consequência para a promoção, e ela não se resolve sozinha:** `.gitignore` **não
desversiona o que já está versionado**. Quando a `dev` for promovida, a regra
chega e os 13 arquivos **continuam rastreados** — é preciso um `git rm --cached`
explícito. Está no ritual de promoção do `CLAUDE.md`.

**A varredura foi feita, e o negativo importa:** rodando o que está versionado na
`main` contra as regras da `dev` —
`git ls-tree -r --name-only origin/main | git check-ignore --stdin` — voltam
**exatamente esses 13 arquivos e mais nenhum**. O buraco do `.gitignore` velho
custou uma coisa só, não é uma família de arquivos espalhada.

#### Achado 2 — a `dev` ficou 2 commits atrás da `main`, e **desta vez não é risco**

A regra do §19 manda conferir isso antes de ramificar, e o motivo dela é o
incidente dos **217 commits** — fase desenvolvida contra código que não existe
mais. Aqui os 2 commits são **duas linhas de README** mais os PNGs do achado 1.
Não há código, e a mudança do README sobrevive à promoção sozinha (a `dev` não
tocou aquelas linhas). **Sincronizar `main` → `dev` importaria os 3,5 MB**, então
o certo é não sincronizar: a divergência é cosmética e morre na promoção.

#### Achado 3 — duas implementações de `stripComments` em sete guardas, e a escolha não está escrita

| Implementação | Arquivos | O que faz |
|---|---|---|
| `(^\|[^:])\/\/[^\n]*` | `bff-seam`, `trust-boundary`, `analytics-catalog` | tira comentário **inline** e protege `https://` |
| `^\s*\/\/.*$` | `image-optimizer`, `images`, `browser-surface`, `api-failure` | tira **só linha inteira** de comentário |

As duas são cópias exatas dentro de cada grupo. **A diferença é real** — a
segunda deixa comentário no fim da linha —, e é aí que mora o risco: o
`api-failure.test.ts` procura `.catch(() => null)` em páginas, e um
`// .catch(() => null)` no fim de uma linha **não seria removido**, virando falso
positivo. É a mesma família das quatro armadilhas da Fase 11.

**Fica como dívida, não como correção**, e o motivo é o custo do erro: unificar
sete guardas de uma vez é exatamente o tipo de mudança que enfraquece guarda sem
ninguém notar. **Gatilho:** o primeiro falso positivo, ou a próxima guarda que
precise varrer fonte — aí o helper nasce compartilhado, com teste próprio.
`collectFiles` (4 arquivos) e `relativePath` (4 arquivos) entram junto.

#### Sobre monitorar a cota antes de estourar

Conferido na referência da API REST da Vercel: **não há endpoint de consumo**.
Existem `billing/charges` (FOCUS) e `billing/buy`, e nada que responda "quantas
transformações já foram usadas". **Aviso antecipado, no Hobby, é só o e-mail** —
e ele foi enviado e passou batido.

O que dá para automatizar é **detecção no dia**, não previsão: uma sonda que peça
uma imagem **que ainda não esteja em cache** e reprove se não vier 200. O
"não cacheada" é obrigatório — a documentação diz que imagem já otimizada
**continua servindo** depois do estouro, então sondar a home devolveria 200 com a
cota zerada. O preço honesto é **1 transformação por execução** (~30/mês, 0,6% da
cota) para testar a cota. Está proposto e ainda **não implementado**.


### 56. O erro que o servidor escolheu devolver não deixava rastro nenhum ✅ 2026-09-09

> **Fase 3 do `docs/Newra-News-Observability-Plan.md` (§7) — PR 5 da ordem do
> §19, e o primeiro da espinha.** Ela existe para a Fase 4: o `code` desta
> taxonomia é a peça do fingerprint que separa uma falha de outra, e é o que dá
> teto à tabela `ErrorEvent`.

#### O inventário, reconferido antes de abrir (a regra do §19)

| Achado escrito no plano | Estado em 09/09/2026 |
|---|---|
| Um `AppError` responde e escreve zero linhas | confirmado — o primeiro ramo do `setErrorHandler` era `return reply.send(...)`, sem log |
| `AppError` só tem `message` e `statusCode` | confirmado |
| Caminho não registrado cai no padrão do Fastify | confirmado, e o corpo foi medido (abaixo) |
| `errorResponseSchema` é `{ error }` e nenhuma tela ramifica por falha | confirmado — o web lê **status**, nunca o corpo do erro (`lib/api.ts`) |

**Uma correção ao inventário do plano:** o §7 abre com *"um
`throw new AppError('...', 500)`"*, e **não existe nenhum** no repositório — os
únicos `AppError` lançados são as subclasses (404/401/403). O buraco é real e é
prospectivo: o ramo estava mudo esperando o primeiro service que dissesse "não
consegui". O que estava mudo **hoje**, com tráfego real, era outra coisa — e o
inventário não a tinha.

#### O que entrou

`ERROR_CATEGORIES` (as seis do plano) e `ERROR_CODES` (**seis**, uma por falha
que a API sabe distinguir hoje), `cause`/`context`, e a decisão de nível numa
função só — `logLevelFor`. O handler global passou a escrever no primeiro ramo;
entrou o `setNotFoundHandler`; e o serializer de `err` passou a carregar
`category`, `context` e o **`cause`**.

**A resposta pelo fio não mudou em nenhum caso, exceto o caminho não
registrado** — `errorResponseSchema` continua `{ error }`, e pôr `code` no corpo
seria contrato para um leitor que não existe. Gatilho para reverter: a primeira
tela que ramifique por qual falha foi.

**921 → 954 testes na API, 66 → 68 suítes.**

#### O achado que não estava no plano, e é o maior

**O `catch` do `authPlugin` engolia toda recusa de sessão, e o handler global
nunca a via.** O `preHandler` recusava com `catch { return reply.status(401) }`:
responde dali mesmo, então o `setErrorHandler` — o lugar que esta fase acabara
de instrumentar — não é chamado. Alcance: **toda rota de conta e de admin**.

O pior caso é o que torna isso caro. `verifyAuthJwt` lança
`'Authentication is not configured'` quando `AUTH_JWT_SECRET` está ausente, e aí
**todo** token é recusado — conta e admin caem juntos — com exatamente a mesma
frase de um token expirado. **Esta variável já falhou em silêncio numa
publicação deste projeto** (é a história que a armadilha do `env-parity`
registra). Não havia como distinguir as duas causas de dentro nem de fora.

Hoje o `refuse` chama `logAppError` — a mesma função do handler, para que os
dois não divirjam — e **responde exatamente o mesmo**: a uniformidade da
resposta é deliberada, quem chamou não precisa saber qual porta bateu. Quem
separa as três causas é o `code`.

#### A regra do plano que a implementação corrigiu

**`category: 'internal'` é `error` mesmo abaixo de 500.** O §7 escreve
`< 500 ⇒ debug`, exceto `authorization`. A regra é certa para 404 e para token
expirado, e errada para o 401 acima: é configuração quebrada com cara de
recusa, e pela regra escrita seria a única falha da API sem uma linha de log.
Categoria dizendo "é defeito nosso" e nível dizendo "não olhe" é contradição, e
ganha a categoria. O plano foi corrigido no mesmo PR (§19: *o documento é a
fonte, e se estiver errado, corrija-o*), e virou a armadilha **30**.

#### Os outros três, todos medidos ao escrever a guarda

- **O caminho não registrado era a única resposta de erro fora do contrato.**
  Medido: `{"message":"Route GET:/api/nao-existe not found","error":"Not
  Found","statusCode":404}` — três campos onde a `docs/api.md` promete um, e o
  caminho pedido **ecoado de volta no corpo**. Ninguém poderia ter notado:
  nenhuma rota declara schema de 404 para o que não é rota, então o
  `response-schema-contract` não alcança, e o `api-docs-drift` compara rotas
  registradas, não respostas. O motivo escrito no plano para o
  `setNotFoundHandler` (*"o `observability.ts` arquiva como rota `unmatched`"*)
  **continua verdade depois da mudança** — `routeOptions.url` segue indefinido
  ali, e `unmatched` é o balde certo, senão o mapa de métricas ganharia uma
  linha por endereço de robô.
- **`ValidationError` era uma classe exportada que nenhum arquivo lançava.**
  Quem valida aqui é o Zod, pelo type provider, e o 400 sai do Fastify. Um
  código no tuple para ela seria cardinalidade reservada a um consumidor
  imaginário — a armadilha da tabela sem leitor pelo avesso, e é a metade da
  regra do `code` que a guarda cobra. Removida.
- **`routes/health/index.ts` tinha a quarta cópia da conferência do
  `JOB_SECRET`, com `!==`.** A revisão da Fase 9 achou três e escreveu
  "`assertJobSecret` é o **único** lugar que compara o `JOB_SECRET`"; esta é uma
  quarta, com a comparação que sai no primeiro byte diferente e vaza o prefixo
  para quem consegue medir. Apareceu porque era um dos sítios que precisavam
  ganhar `JOB_SECRET_INVALID`. Cinco linhas viraram uma chamada.

#### A auditoria de completude, e os três códigos que ela acrescentou

Feita **depois** do CI verde, enumerando toda construção da família do
`AppError` com o código que ela resolve, e toda resposta de erro que **não**
passa pelo handler global (a armadilha 29, recém-escrita, virando ferramenta).
Ela achou três falhas distintas compartilhando código com outra coisa — e a
primeira é a mais cara:

- **`POST /dev/dashboard/session` não escrevia nada.** É o **único formulário
  de senha do produto**, alcançável de fora, e responde **303** — então nem a
  linha de acesso do `observability.ts` ajudava, porque 303 < 400 e a tentativa
  saía em `info`, no meio do tráfego normal. Quem insistisse em adivinhar o
  `JOB_SECRET` não produzia sinal nenhum. `authn_fail` é o evento canônico do
  vocabulário de log do OWASP que o **§3.2 deste mesmo plano cita**, e era o que
  faltava. Virou `DASHBOARD_SECRET_INVALID`, separado do `JOB_SECRET_INVALID`
  porque a superfície é outra: um é máquina com segredo velho, o outro é gente
  adivinhando. **O palpite não entra no log** — registrar a tentativa não é
  registrar o que foi tentado, e há asserção sobre isso.
- **`POST /api/auth/upsert` conflava o evento mais sensível da API com o de
  maior volume.** É a **única rota que cria usuário**; ali a assinatura confere
  e o `purpose` passou, e o que falha é o token de uma pessoa sendo usado para
  criar a conta de outra — o próprio comentário do arquivo dizia isso em prosa.
  Sob `AUTH_TOKEN_INVALID` ficaria enterrado no balde de todo token expirado,
  que é a versão por `code` do que a regra de nível evita por `level`. Virou
  `AUTH_SUBJECT_MISMATCH`.
- **Sessão que nós assinamos e que não identifica ninguém.** `account:35` e
  `favorites:61` recusam um token **já verificado** que chega sem `sub`/`email`
  — e forjar um exigiria o `AUTH_JWT_SECRET`, então quem emitiu fomos nós (o
  `api-proxy.ts` assina `email: session.user.email ?? ''`). O leitor fica
  logado com toda rota de conta respondendo 401, em silêncio. Virou
  `AUTH_SESSION_INCOMPLETE`, com `category: 'internal'` — o que o faz sair em
  `error` pela mesma regra do `AUTH_NOT_CONFIGURED`.

**O que a auditoria conferiu e estava em ordem:** as seis categorias do plano,
as 19 construções da família (cada uma com o código resolvido conferido à mão),
e o `NOT_FOUND` compartilhado por nove sítios — esse fica, porque o fingerprint
da Fase 4 carrega `route`, e é a rota que os separa.

#### As guardas, e as três vezes que elas foram vistas reprovando

| Guarda | O que trava |
|---|---|
| `tests/utils/error-taxonomy.test.ts` | conjuntos fechados, classificação de cada subclasse, e **as duas metades da regra do `code`**: nenhum literal interpolado ou computado, e nenhum código no tuple sem quem o lance |
| `tests/plugins/error-handler.test.ts` | **a fiação** — um pino em `trace` no lugar do `baseLogger`, com o serializer real, medindo nível, campos e redação pelo caminho de produção |

A primeira usa `ts.createSourceFile`, e é a armadilha 27 aplicada de saída:
distinguir `'NOT_FOUND'` de `` `NOT_${x}` `` é gramática, não texto. Duas
decisões a mais nela, e as duas saíram de vê-la falhar:

- **a família do `AppError` é derivada do próprio arquivo**, não digitada — lista
  escrita à mão responde "o que eu lembrei de olhar", que é exatamente como a
  varredura da Fase 7a deixou de fora a única rota fora de `app/api`;
- **os defaults contam como uso.** A primeira versão reprovou `INTERNAL` como
  "código que ninguém lança", e ele é o que **todo** `new AppError('...')` sem
  opções carrega — o literal está no `?? 'INTERNAL'` do construtor, não numa
  propriedade `code:`. A varredura passou a ler também as atribuições a
  `this.code`/`this.category` dentro de `errors.ts`, e reprova se um default
  deixar de chegar a um literal.

Os três controles negativos, rodados: um `code` interpolado num call site
reprova (duas asserções); apagar a linha de log do handler reprova (cinco);
tirar o `setNotFoundHandler` reprova (duas).

#### O que fica de dívida

**A taxonomia ainda não alcança o pipeline nem os providers.** Os `throw new
Error(...)` de `gemini.provider`, `newsdata.provider`, `resend.provider` e
`pipeline.service` continuam sendo erro cru — chegam ao handler pelo ramo do
"erro que o servidor não escolheu", que já logava. Convertê-los é o que dá
`category: 'upstream'` a uma falha de terceiro, e `upstream`, `database` e
`contract` são hoje **categorias sem ninguém que as produza**. Não é regressão:
o §7 fala do handler da API, e o `ErrorEvent` da Fase 4 é quem cria o leitor
para essa distinção. **Gatilho:** a Fase 4, que traz `origin: PIPELINE` e passa
a agrupar por `(code, category)` — sem os providers convertidos, todo erro de
terceiro cairia num fingerprint só.

### 57. A verificação pós-merge da Fase 3: três defesas que disparavam caladas ✅ 2026-09-09

> **Follow-up da Fase 3**, no mesmo formato do item 52 (que foi o da 7a). A
> pergunta é outra: não *"o código está certo?"* — o CI já respondeu isso — e sim
> ***"o que ficou de fora?"***. É a terceira vez que essa pergunta paga, e a
> terceira vez que ela é feita depois do merge.

#### O método, que é o que vale repetir

Duas varreduras mecânicas sobre a árvore mergeada, nenhuma delas sobre o diff:

1. **toda cláusula `catch` que descarta o erro** — com ou sem binding;
2. **toda resposta de erro que não passa pelo handler global** — que é a
   armadilha **29**, escrita na própria Fase 3, usada agora como ferramenta.

A segunda achou **sete** saídas laterais. Quatro já estavam cobertas pela fase;
**três disparavam caladas**, e as três são defesas.

#### Os três achados

- **A mitigação de uma GHSA *high* não escrevia nada.** O `onRequest` do
  `buildApp` recusa `Content-Type` com caractere de controle — é o bypass da
  validação de corpo da `fastify@4`, corrigido upstream só na `5.7.2` — e
  recusava com um 415 mudo. **Ninguém manda TAB no `Content-Type` por
  acidente**: é sonda contra CVE conhecida, exatamente o evento que a §3.2 do
  plano quer ver. Nasceu `CONTENT_TYPE_REJECTED`.

  > **`category: 'authorization'` e não `'validation'`, e o motivo é o nível.**
  > `validation` sairia em `debug`, e **produção roda em `LOG_LEVEL=info`** — a
  > linha simplesmente não existiria, e a correção não compraria nada. A
  > categoria foi alargada no comentário para o que ela de fato significa:
  > *requisição recusada por uma guarda*, o que inclui a requisição moldada para
  > escapar de uma. É a segunda vez nesta linha de trabalho que o par
  > categoria/nível força uma decisão em vez de aceitar o default.

- **`verifyAuthJwt` descartava a razão do jose, e a Fase 3 tinha acabado de
  criar o campo para guardá-la.** Expirado (`JWTExpired`), assinatura errada
  (`JWSSignatureVerificationFailed`) e token malformado (`JWSInvalid`) pedem
  ações opostas — relógio fora de sincronia, segredo divergente entre BFF e
  API, cliente quebrado — e chegavam ao log como a mesma frase. Agora vão no
  `cause`. **A resposta não muda**: dizer *por que* o token foi recusado ajuda
  quem está adivinhando.

- **`invalid` colapsava três situações no `/api/health/providers`.** "Chave
  recusada" (rotacione a chave), "provedor fora do ar" (espere) e "timeout"
  (pode ser a nossa rede) eram a mesma palavra na resposta e no painel dev. **O
  `ProviderStatus` não mudou** — ele é contrato declarado, serializado por
  schema, e um quarto valor mexeria em `docs/api.md`, no tipo compartilhado e na
  tela. O que mudou é o outro lado: a razão passou a existir no log, com o nome
  do provider e o `cause`.

  > **A URL da sonda não entra na linha**, e há asserção sobre isso. Ela carrega
  > a chave (`?apikey=`, `?key=`), e depender do redator para tirá-la seria
  > depender de ele conhecer aquele valor — o que só é verdade porque o `env`
  > está mockado no teste. O que identifica a sonda é o nome do provider.

#### O que **não** virou correção

- **O `authorized()` do painel dev continua calado quando não há credencial
  nenhuma** — é o caminho normal, é assim que se chega ao formulário, e uma
  linha por visita ensina alguém a ignorar o log. Ele registra quando uma
  credencial é **apresentada e recusada**, que é outra coisa. Há asserção para
  os dois lados.
- **O `NOT_FOUND` compartilhado por nove sítios fica como está**: o fingerprint
  da Fase 4 carrega `route`, e é a rota que os separa.

#### O buraco do Gitleaks, medido pela terceira vez

O push do merge da Fase 3 varreu **`0 commits`** e imprimiu `✅ No leaks
detected`. O log dá o comando: `git log -p --no-merges --first-parent
8c891bc^..d092987`. O conteúdo *foi* varrido no PR — nada escapou —, mas o gate
do merge é decorativo, e agora há três medições dizendo isso. Continua dívida
com gatilho no §16, sem ação nova neste PR.

#### Guardas

Nenhum arquivo de teste novo: os três achados entraram **nas guardas que já
existiam para aquelas peças**, que é onde alguém vai procurar.

| Guarda | Ganhou |
|---|---|
| `tests/utils/jwt.test.ts` | expirado e assinatura errada produzem `cause.name` **diferentes**, e a mensagem na resposta continua uma só |
| `tests/plugins/error-handler.test.ts` | o 415 sai em `warn` com `CONTENT_TYPE_REJECTED`, **o cabeçalho forjado não entra no log**, e um `content-type` bom não gera linha |
| `tests/services/health.service.test.ts` | o provider é nomeado, o `cause` sobrevive, **a URL com a chave não aparece**, chave recusada traz `statusCode` e provider saudável não gera linha |

**954 → 964 testes na API.**

### 58. A guarda do `content-type` provava a defesa com uma requisição impossível ✅ 2026-09-09

> **Achado da verificação pós-merge da promoção `dev → main` (#168).** Sondar a
> mitigação contra produção era um passo de rotina; ela **não disparou**, e medir
> em vez de deduzir deu três coisas que nenhuma suíte podia ver.

#### O que a sonda contra produção mediu

`Content-Type: application/json` com TAB no fim respondeu **400**, não 415 — e o
`curl` **tinha enviado** o TAB (confirmado com `cat -A`: `application/json^I`).
Com o caractere **no meio**, produção responde **415**.

#### As três medições, e nenhuma era dedução

1. **O parser HTTP do Node apara o espaço em branco do fim do valor do header**
   (RFC 7230). Medido com servidor Node cru e requisição por socket:
   `application/json<TAB>` chega ao app como `application/json`; no meio,
   sobrevive. **A forma com TAB no fim não pode existir sobre HTTP** — e era a
   **única** asserção de 415 do `content-type-bypass.test.ts`. O `inject` a
   preserva porque o `light-my-request` entrega o objeto de headers direto ao
   Fastify, sem parser no meio.
2. **O 415 da forma alcançável é do próprio Fastify.** Medido num Fastify puro,
   sem hook nenhum: `application/json;<TAB>charset=utf-8` responde **415
   `FST_ERR_CTP_INVALID_MEDIA_TYPE`**, e `application/json<TAB>` responde **200**
   com o corpo parseado — nenhum bypass, porque o header chegou limpo. Ou seja: a
   primeira versão da guarda nova, escrita para consertar o achado, **também
   passava pelo motivo errado**. Só o controle negativo pegou.
3. **O que o hook compra, e é medido:** sem ele, o 415 do Fastify responde
   `Unsupported Media Type: application/json;<TAB>charset=utf-8` — **entrada
   hostil refletida de volta no corpo**. Com ele, a frase é fixa. O status não
   distingue os dois; a mensagem sim.

#### O que mudou

**Nenhuma linha de `src/`.** A mitigação fica: remover uma defesa de segurança
com base numa enumeração parcial de formas seria trocar risco conhecido por
risco desconhecido. O que mudou é a guarda, que passou a falar **pelo fio** (uma
porta efêmera no loopback, porque o parser é a peça em disputa) e a assertar a
**frase fixa**, que é a assinatura do hook.

O `error-handler.test.ts` da Fase 3 tinha o mesmo defeito na asserção do log de
415 — usava a forma com TAB no fim — e passou a usar a alcançável.

> **Gatilho para reavaliar o hook: a `fastify@5`**, onde o defeito é corrigido
> upstream e ele perde a razão de existir. Já é dívida da Fase 13.

#### A lição, que é de método

**`app.inject()` não passa pelo parser HTTP.** Onde a coisa em teste *é* o
tratamento de um header cru, o `inject` mede uma requisição que o fio não
entrega. É a família de "guarda que passa verde sobre o defeito que existe para
achar", agora numa forma nova: não é o regex que lê mal, é o harness que
constrói uma requisição impossível.

E o corolário, que custou duas tentativas: **um status compartilhado por duas
origens não prova de quem é a resposta.** A primeira correção assertava `415` e
teria continuado verde com o hook desligado, porque o Fastify devolve 415
sozinho para aquele mesmo header.

**964 → 967 testes na API.**

### 59. Fase 4, PR 1 de 2 — a migration do `ErrorEvent` ✅ 2026-09-10

> **§8 do plano de observabilidade, primeiro dos dois PRs.** Este é *só* schema:
> a tabela, os dois enums e os dois índices que o `PipelineLog` nunca teve. O
> `recordError`, o buffer e a retenção de 14 dias vêm no PR de código.

#### O que entrou

**`ErrorEvent`, uma linha por `(fingerprint, windowStart)`.** Não por
ocorrência: um 500 que dispara 10.000 vezes numa hora é *uma* linha com
`count: 10000`, e é o que dá teto à tabela — ela cresce com *falhas distintas ×
24*, nunca com o tráfego. O custo está escrito no comentário do model, porque é
real: **não dá para reconstruir a ocorrência individual**. Sobrevivem `count`,
as duas pontas da janela (`firstRequestId`/`lastRequestId`, que acham a linha do
log) e um `context` amostrado.

Três decisões que o plano pedia, e o comentário do model explica cada uma:

- **Sem FK para `PipelineLog`**, e o motivo não é a cascata — o `ErrorEvent`
  vive 14 dias e o run 30, então o erro sempre morre primeiro. É o
  coalescimento: uma linha cobre uma hora e pode acumular ocorrências de mais de
  um run, então `pipelineLogId` é o **último visto**. FK afirmaria um vínculo
  que a agregação torna falso, e impediria o expurgo do run.
- **`code` e `category` são texto, não enum do Postgres.** O conjunto fechado
  mora em `utils/errors.ts`, com guarda derivada do parser; repeti-lo no banco
  cobraria uma migration por código novo — e **cada fase seguinte deste plano
  acrescenta pelo menos um**. `origin` e `severity` são enum de verdade: esses
  dois são da forma do sistema, não da taxonomia que cresce.
- **Nenhum `@@index([fingerprint])` sozinho.** O `@@unique([fingerprint,
  windowStart])` já é o alvo do upsert e serve busca por prefixo (armadilha 12).

**E os dois índices do `PipelineLog`, que a fase aproveita para pagar.** A
tabela viveu nove fases com **zero `@@index`**, enquanto `getDevLogs` ordena por
`startedAt desc`, a idempotência do disparo filtra por `(status, startedAt)` e a
etapa 8 apaga por `startedAt`.

#### A guarda nova, e o buraco que ela fecha

`migrations.test.ts` ganhou **"as migrations acompanham o schema que
declaram"** — e o buraco é sério: editar o `schema.prisma` e esquecer o
`prisma migrate dev` **não produz sintoma nenhum na suíte**. O `prisma generate`
lê o *schema*, então o client tipa a tabela nova, o `tsc` aprova, todo teste
passa e o código que a usa fica verde. O erro só aparece na primeira consulta
contra o banco real — que é **produção**, porque o `migrate.yml` aplica o que
existe em `migrations/`, não o que o schema diz.

Ela compara **conjuntos derivados da fonte**: os `model`, os `enum`, e os nomes
de índice que a convenção do Prisma implica (`Modelo_campo_campo_idx`,
`..._key`). Tabela nova entra na varredura sozinha. Vista reprovando nas duas
direções antes de servir — com a migration ausente (6 índices, 1 tabela e 2
tipos faltando) e com um índice renomeado à mão no SQL.

**O limite está escrito nela:** pergunta se o objeto foi *criado*, não se
sobreviveu a um `DROP` posterior, e **não substitui o replay** contra banco de
rascunho. Ela tranca o esquecimento, que é a falha frequente; o replay tranca o
SQL inválido, que é a rara.

> **O SQL não foi escrito à mão nem gerado contra o banco.** O Docker local
> estava fora do ar, e `prisma migrate diff --from-empty --to-schema-datamodel`
> **não precisa de banco nenhum** — ele devolve o SQL canônico do schema
> inteiro, de onde saíram verbatim o `CREATE TABLE`, os dois `CREATE TYPE` e os
> seis `CREATE INDEX`. É o caminho a usar quando não há Postgres à mão: o
> resultado é o que o Prisma geraria, não o que eu lembrei da convenção.

#### A segunda guarda, e ela achou deriva de meses

`tests/docs/schema-docs-drift.test.ts` — o `packages/database/CLAUDE.md`
enumera **models e enums um por um**, numa seção que a mudança de schema não
abre. É a forma exata do `13` dos feeds, com a diferença de que aqui a deriva
não é um número errado, é uma **ausência**: a tabela nova simplesmente não
aparece e nada fica vermelho.

Na estreia ela reprovou sobre quatro ausências anteriores a esta fase —
**`UserPreference`** (21/08) e **`ProductEvent`** (22/08) nunca entraram na lista
de Models; **`FavoriteItemType`** e **`ThemePreference`** nunca entraram na de
Enums. E ao corrigir apareceram mais duas frases falsas no mesmo arquivo: o
`Favorite` descrito como *"único por par userId+newsId"*, que deixou de ser
verdade na Fase 6 (hoje alcança notícia **e** briefing, por
`userId+itemType+itemId`), e a nota dizendo que o cleanup *"só apaga News,
Article e PipelineLog"*, que ignora os 90 dias do `ProductEvent` desde a Fase 8.

**O documento que uma sessão fria lê para saber o que existe no banco estava
errado em seis pontos, e nada podia acusar.**

#### O ER também mudou, e a contagem saiu dele

`ERROR_EVENT` entrou no `er-diagram.mermaid`, com a relação lógica para
`PIPELINE_LOG` marcada como *"último visto, sem FK"*. O cabeçalho dizia **"as 12
tabelas"**; a contagem foi **removida** em vez de corrigida — número que
descreve uma coleção apodrece no primeiro `model` novo, e quem garante que o
desenho está completo é o `diagram-drift.test.ts`, que compara com a lista do
schema. O diagrama foi conferido renderizando (`mermaid.render`, 396 KB de SVG),
não só pelo parser da guarda.

**967 → 974 testes na API** (68 → 69 suítes). Nenhuma mudança em `src/`.

### 60. Fase 4, PR 2 de 2 — a falha parou de morrer com a linha de log ✅ 2026-09-10

> **§8 do plano de observabilidade, a metade de código.** A tabela existia desde
> o PR anterior e ninguém escrevia nela. Agora escrevem: toda porta da API que responde erro,
> o ramo do 500 cru, e toda etapa do pipeline que anuncia `WARN` ou `ERROR`.

#### O contrato, e por que cada metade dele é assim

**`recordError` é síncrona, coalescente e nunca lança.** As três não são estilo:

- **Síncrona** porque escrever no banco dentro do tratamento de um erro *de
  banco* é falha auto-amplificante (armadilha 2). Ela muta um `Map` e retorna
  `undefined`; quem persiste é um intervalo de 30 s mais o `onClose`. A guarda é
  **pelo parser, sobre a forma da declaração** — sem `async` e com retorno
  declarado `void` —, e as duas asserções são necessárias: `async` obriga o
  retorno a virar `Promise<void>`, mas dá para devolver uma promessa **sem**
  `async`, e aí só o tipo denuncia.
- **Coalescente** porque sem isso um laço que falha em cada iteração escreve
  linha na velocidade em que falha (armadilha 5). Uma linha por
  `(fingerprint, hora)`, com `count`.
- **Nunca lança**, e a falha do flush é escrita pelo `baseLogger` **direto** —
  nunca por `logAppError`, que chamaria `recordError` de volta e fecharia o laço
  exatamente quando o banco está fora. Há teste afirmando que o buffer não
  volta a encher nesse caso.

#### Os quatro achados, e nenhum estava no plano

**1. A `severity` precisava entrar no fingerprint.** O desenho dizia
`origin + code + route`. Só que o pipeline registra a mesma etapa como `WARN`
(degradou, o run seguiu) e como `ERROR` (abortou) — as duas cairiam na mesma
linha, com a segunda apagando a gravidade da primeira na tela de quem está
lendo. Hoje é `origin:severity:code:route`.

**2. O flush do `onClose` precisava de prazo, e o teste mediu o preço.** A
primeira versão esperava o banco sem limite. A suíte `admin-pipeline` — que
**não** mocka o Prisma e produz 401 de propósito — travou o `afterAll` em
**10 s de timeout de hook**, contra um Postgres local que nem estava no ar. O
sintoma em produção seria pior que um CI vermelho: `app.close()` é o caminho do
`SIGTERM`, e esperar o banco justamente quando **o banco é o suspeito** entrega o
processo ao `SIGKILL` — perdendo o buffer do mesmo jeito e atrasando a volta.
`ERROR_EVENT_CLOSE_TIMEOUT_MS` são 2 s, e a corrida não cancela a consulta: ela
só para de esperar.

**3. Ciclo de import entre `utils/errors.ts` e o service.** A primeira versão pôs
o adaptador `AppError → registro` dentro do service, que precisava de
`logLevelFor` — e `errors.ts` precisa de `recordError`. Os dois em tempo de
execução, com o service carregando o Prisma. O adaptador foi para `errors.ts`,
que é quem já é dono da regra de nível; o service importa dali **só tipo**, que
some na compilação.

**4. Uma guarda minha passava verde sobre o defeito que existia para achar.** A
asserção "separa por severidade" comparava o par do pipeline —
`PIPELINE_STAGE_DEGRADED` em `WARN` contra `PIPELINE_STAGE_FAILED` em `ERROR` —
e, como o **código** já diferia, continuava verde com a severidade removida do
fingerprint. Sétima vez desta família neste projeto, e de novo só apareceu
**insistindo em ver a guarda reprovar**: as cinco quebras de propósito (tirar o
`recordAppError`, tirar o `recordPipelineEvent`, tirar o `onClose`, tornar
`recordError` `async`, tirar a severidade) foram rodadas uma a uma, e a quinta
não reprovou.

#### O que a fiação alcança, e onde ela declara exceção

A chamada mora em **dois pontos únicos** — `logAppError` (toda porta da API que responde erro)
e `logPipelineEvent` (toda etapa) —, e não nos `catch`: enumerar `catch` à mão é
a forma de guarda que a Fase 7a viu falhar por omissão. **A exceção é o ramo do
500 cru** no `app.ts`: ele não é `AppError`, não passa por `logAppError`, e é a
falha que menos se sabe explicar depois — a chamada é explícita ali, com
`code: 'UNHANDLED'`, que fica **fora** de `ERROR_CODES` de propósito (aquele
tuple é o que o servidor *escolhe lançar*, e a guarda da Fase 3 cobra que todo
membro tenha quem o lance).

E `debug` **não** vira linha: um 404 em `/news/:id` é resultado normal, e gravá-lo
encheria a tela da Fase 5 com a única falha que não é falha.

#### O que o pipeline ganhou, e a dívida que ele carrega

Toda etapa que anuncia `WARN`/`ERROR` vira registro, com a etapa em `route`
(`stage-8.5`) — o que responde *"a etapa 8.5 falha há três dias?"*, pergunta que
o `PipelineLog` nunca respondeu porque ele guarda o desfecho de **um** dia. São
dois códigos, `PIPELINE_STAGE_FAILED` e `PIPELINE_STAGE_DEGRADED`.

> **A categoria é inferida do provider, e isso é dívida com gatilho.** Os
> providers ainda lançam `Error` cru — a taxonomia da Fase 3 não os alcança —,
> então `prisma` vira `database`, provider conhecido vira `upstream`, e o resto
> `internal`. **Gatilho para apagar a inferência:** converter `gemini`,
> `newsdata`, `resend` e o `pipeline.service` para `AppError`.

#### As guardas

> **O CodeQL do PR apontou a primeira versão desta guarda, e tinha razão.**
> `js/use-of-returnless-function`: ela lia o valor de retorno de uma função
> `void` (`expect(recordError(...)).toBeUndefined()`), que é defeito em qualquer
> outro lugar do código. **A sugestão automática é que não servia** — trocava a
> asserção por `expect(() => …).not.toThrow()`, que mede outra coisa e que o
> mesmo arquivo já media três linhas abaixo: apagaria uma guarda e duplicaria
> outra. O que entrou cobre **mais** que a versão acusada, porque o tipo
> declarado pega a promessa devolvida **sem** `async`, forma que a checagem de
> modificador sozinha deixava passar. Vista reprovando nas duas quebras.

- `tests/services/error-event.test.ts` — o contrato (síncrona, pelo parser),
  o coalescimento, a janela de hora cheia, a separação por rota e por
  severidade, a redação da mensagem, o flush com prazo, e a retenção. Mais a
  varredura, **pelo parser**, cobrando que nenhum `code` chegue interpolado ao
  `recordError` — o buraco que a guarda da Fase 3 não alcança, porque ali o
  parâmetro é `string` de propósito (`origin: PIPELINE` não passa pelo tuple).
  Ela aceita três formas com teto e nomeia cada uma: literal, constante do
  módulo, e a leitura de `.code`, que a outra guarda já limita.
- `tests/plugins/error-handler.test.ts` e `tests/services/pipeline-event.test.ts`
  — **a fiação** (armadilha 28), incluindo a asserção de que o `onClose` esvazia
  o buffer. Sem ela, tirar o hook deixaria tudo verde e o desligamento voltaria
  a perder o registro do que o causou.

> **E o mock parcial mentiu por omissão outra vez, do jeito documentado.** O
> `errorEvent` não estava no `vi.mock` de `@newranews/database` das duas suítes
> de pipeline, então a etapa 8 lançava e caía de `INFO` para `WARN` — com o
> comentário do teste vizinho, escrito quando o `ProductEvent` entrou, dizendo
> exatamente isso. Duas linhas de mock.

**974 → 1.003 testes na API** (69 → 70 suítes). Web inalterado em 683.

### 61. A verificação pós-merge da Fase 4: quatro falhas que ainda morriam com a linha de log ✅ 2026-09-12

> **Mesma pergunta dos itens 39, 52 e 57 — *o que ficou de fora?* —, e o método
> foi enumerar a superfície.** Duas varreduras sobre a `dev` mergeada: todo
> `warn`/`error` escrito **fora** dos dois pontos únicos (`logAppError` e
> `logPipelineEvent`), e todo chamador de `logAppError`. A primeira deu 22
> linhas; classificadas uma a uma, **quatro eram lacunas**, o resto era coberto
> pelo caminho terminal ou excluído de propósito (a falha do próprio flush, a
> sonda de saúde, o boot). A segunda deu a porta de maior volume sem o campo que
> liga a tabela ao log.

#### As quatro falhas sem registro durável

1. **O Gemini falhando com o Groq entregando.** É a degradação mais frequente
   medida neste projeto (dois dias seguidos em 02–03/09), e sobrava uma linha de
   `warn` no stdout mais o `aiProvider` da métrica — nada que respondesse *"há
   quantos dias?"*, que é o gatilho escrito no `CLAUDE.md` (três seguidos). O
   `generateArticle` passou a devolver `primaryError` no fallback bem-sucedido,
   e a etapa 6 grava um `WARN` (`upstream`, `stage-6`). **`pipelineErrors` não
   muda:** o briefing saiu, e "sucesso degradado" é função sobre eventos que a
   Fase 8 define.
2. **O `catch` final do pipeline quando o próprio banco abortou o run.** A
   ordem era `update` (para `FAILED`) → `logPipelineEvent(ERROR)`. Com o banco
   fora, o `update` lançava, o `ERROR` nunca era escrito, e o `.catch` de fora
   só logava. Invertida: o evento vai para o buffer — síncrono, nunca lança —
   **antes** da ida ao banco.
3. **O disparo interno do cron falhando antes de existir um run.** Sem
   `PipelineLog`, sem `ErrorEvent`; só `app.log.error`. Virou
   `PIPELINE_STAGE_FAILED` em `stage-0`, a convenção do pipeline para "sobre o
   run inteiro". (O gatilho principal, o cron da Vercel, passa pela rota e já
   caía no handler global.)
4. **A *"Collection degraded"* classificada como `internal`.** A inferência de
   categoria lia `context.provider`, e na etapa 1 o provider mora dentro de cada
   `FetchWarning`. Um feed em `ETIMEDOUT` — a classe de falha mais comum do
   pipeline — saía com a categoria de "defeito nosso". É `upstream`.

#### As inconsistências, e três eram minhas

- **O `authPlugin` era a única porta sem `requestId`** — e é a de maior volume:
  todo 401 nascia sem o elo com a linha do log. Passei o campo nas quatro outras
  e esqueci justamente esta.
- **O enterro do run morto gravava `pipelineLogId: null`** sobre um id que
  estava na mão. `recordError` lia só o `AsyncLocalStorage`, e `triggerPipeline`
  enterra o `RUNNING` velho **fora** do contexto do run novo. `logPipelineEvent`
  sempre teve o id como primeiro parâmetro; agora o passa, e o contexto é
  reserva.
- **"Três portas" em quatro documentos.** Corrigi o comentário do código no PR
  #179 e deixei a mesma contagem errada no `CLAUDE.md`, no plano e duas vezes
  neste arquivo. Virou "toda porta da API que responde erro" — a saída que o
  código já tinha tomado.
- **`'unmatched'` escrito seis vezes em `src/`.** O balde é chave no mapa de
  métricas e no `route` do `ErrorEvent`; o dia em que uma cópia virasse
  `'unknown'` o balde se partiria em dois sem nenhuma guarda acusar. Hoje mora
  em `routePatternOf` (`utils/request-route.ts`), com guarda pelo parser
  reprovando a sétima.
- **Os dois diagramas do pipeline** diziam que a etapa 8 apaga "artigos e
  eventos >90d" e não sabiam dos 14 dias do erro. O `diagram-drift` compara
  etapas, não o que cada etapa faz.

#### As refatorações

- **O teto do `code` virou tipo.** `RecordedErrorCode` é a união dos literais
  da taxonomia com as três constantes do service; `category` virou
  `ErrorCategory`. Um `code` interpolado **deixa de compilar** — a guarda pelo
  parser continua porque enumera os call sites, mas o teto em si passou ao
  `tsc`.
- **O 500 cru leva `name`, `code` e `cause` no `context`.** `code: UNHANDLED`
  é constante de propósito, então a linha dizia só a rota e uma mensagem
  redigida; `PrismaClientKnownRequestError` + `P1001` é o que a torna legível
  sem abrir o log. O `context` passa pela mesma redação da mensagem.
- **O `currentStage = 1` duplicado** — o `js/useless-assignment-to-local` que o
  CodeQL apontava na `main` desde 05/09 — saiu: o inicializador **é** a etapa 1.

#### O que foi visto e ficou como está, com o motivo

- **As sondas de `/api/health/providers`** escrevem `warn` e não gravam
  `ErrorEvent`: são medição sob demanda, e gravá-las dobraria a contagem com as
  falhas que o pipeline já registra do mesmo provider. **Gatilho:** a tela da
  Fase 5 pedir histórico de saúde por provedor.
- **O retry de `ai-utils`** avisa a cada tentativa; se todas falham, o erro
  chega ao `catch` do pipeline e é gravado ali. Gravar a tentativa contaria
  três vezes uma falha.
- **A falha do próprio flush e a do `pipelineEvent.create`** continuam pelo
  `baseLogger` direto — o laço.

#### O método, de novo

**As oito quebras de propósito foram rodadas uma a uma, por script, e as oito
reprovaram.** E a primeira execução do script quebrou por outro motivo — o
`subprocess` do Python decodificando o stdout do vitest em cp1252 —, o que é a
mesma família da armadilha do heredoc: ferramenta de verificação que falha
antes de verificar parece verificação que passou, se ninguém ler a saída.

**1.003 → 1.015 testes na API** (70 → 71 suítes). Web inalterado em 683.

### 62. Fase 5, PR 1 de 3 — a migration: `AuditEvent`, `DailyUptime`, e o `aiTokensUsed` fora ✅ 2026-09-12

> **§9 do plano de observabilidade, primeiro dos três PRs.** Este é *só* schema,
> pela medida da Fase 4: a tabela de auditoria de admin, o acumulador das horas
> do plano, e a coluna morta removida. A API que escreve nas duas tabelas é o
> 5b; as telas são o 5c.

#### As duas decisões, tomadas antes de escrever schema

O inventário de 12/09 (fim da §9) deixava duas perguntas *"a tomar antes de
desenhar"*, e as duas eram schema — por isso são deste PR e não do 5c.

**A auditoria de admin virou tabela: `AuditEvent`.** Uma linha por
**ocorrência**, ao contrário do `ErrorEvent` — auditoria responde *qual*
clique, de *quem*, *quando*, e coalescer por hora apagaria exatamente isso. O
teto vem de outro lugar: só um humano com sessão ADMIN produz linha, então a
tabela cresce com cliques, nunca com tráfego. `actorId` é `User.id` **sem FK**
(a trilha tem de sobreviver ao ator; é o padrão de todo `userId` do schema) e
**só o id** — nenhum e-mail, como o `ErrorEvent`; `action` é **texto** com o
conjunto fechado no código, pela regra do `ErrorEvent.code`; `targetId` e
`outcome` separam "clicou" de "aconteceu". Retenção de **365 dias**, aplicada
pela etapa 8 no 5b. As alternativas, recusadas com motivo: `ErrorEvent` com
`origin` próprio poluiria a rosquinha de erro e herdaria 14 dias e
coalescimento; adiar com gatilho é adiar para o momento em que já é tarde.

**As horas do plano viraram acumulador: `DailyUptime`.** Uma linha por dia UTC,
**incrementada** — o heartbeat do 5b faz `upsert` com `increment` do delta
desde o último tique e o `onClose` grava o resto com o prazo que o flush do
`ErrorEvent` já tem. Perda máxima por `SIGKILL`: um intervalo. Leitura: soma do
mês / 750 h, que é o arco de saturação que a §4.3 chama de *"o mais importante
do plano inteiro"* — e que em 29/08 teria mostrado 744 h chegando. **Não é
coluna do `DailyMetric`**: aquela linha nasce na etapa 9 e o seed também a
cria — dois escritores com cadências diferentes na mesma linha. O rótulo
honesto ("esta instância, desde X") foi recusado porque deixa o arco sem
existir.

#### O achado que muda o 5b: a API não sabe quem disparou o pipeline

O inventário dizia que `request.user.sub` está disponível no `POST
/api/jobs/daily-pipeline` *"via BFF"*. **Não está.** A cadeia é BFF (sessão
ADMIN) → `GET /api/cron/daily-news` (`CRON_SECRET`) → API (`JOB_SECRET`), e a
API recebe o disparo **sem usuário nenhum** — o único lugar onde o ator existe
é o BFF. A tabela nasceu com `actorId` obrigatório de propósito (linha de
auditoria sem ator não é auditoria), e encaminhar o ator pela cadeia é trabalho
do 5b, escrito na §9 para não ser redescoberto.

#### As duas guardas de coluna, e o buraco que o inventário tinha previsto

**Nenhuma das quatro asserções da Fase 4 alcança coluna.** Remover
`aiTokensUsed` do schema e esquecer o `DROP COLUMN` deixava a suíte inteira
verde — model, enum e índice continuavam todos criados — e o banco de produção
ficaria com uma coluna que nenhum código lê, para sempre, sem que `migrate
status` reclamasse. É o buraco da Fase 4 pelo avesso: lá, o esquecimento
quebrava produção na primeira consulta; aqui, não quebra nada nunca, e é por
isso que ninguém o acharia.

- **`migrations.test.ts` ganhou um replay estático de colunas.** Aplica, na
  ordem do `migrate deploy`, os `CREATE TABLE`, `ADD COLUMN`, `DROP COLUMN` e
  `RENAME COLUMN` de todas as migrations sobre um conjunto por tabela, e compara
  com as colunas escalares do schema **nas duas direções**. O `RENAME` da Fase
  6 (`newsId` → `itemId`) é o que obriga o replay a ser em ordem em vez de um
  `includes`; o `ADD COLUMN` em continuação de linha do formato do Prisma e o
  `UPDATE` de backfill escrito à mão foram os dois casos que o parser teve de
  ler. Na estreia, os 13 models já existentes bateram sem divergência.
- **`diagram-drift.test.ts` passou a comparar o ER coluna a coluna.** A
  comparação por entidade — a que existia — passava verde com o `aiTokensUsed`
  desenhado depois de sair do schema, e o inventário da §9 tinha escrito isso
  como previsão. As 13 entidades de 01/09 bateram até no atributo.

**As duas foram vistas reprovando nas duas direções antes de servir:** com a
coluna tirada do schema e nada mais (*"criada pelo SQL, ausente do schema"* /
*"desenhada, ausente do schema"*), e com uma coluna fantasma acrescentada só ao
schema (*"no schema, sem SQL que a crie"* / *"no schema, não desenhada"*).

> **E a quebra de propósito mordeu de volta:** restaurar o schema com `git
> checkout` **reverteu o PR inteiro**, não só a coluna fantasma — o arquivo não
> estava commitado. Salvou o backup feito por reflexo um comando antes.
> Lição pequena e barata: quebra de propósito sobre arquivo não commitado se
> desfaz com o backup, nunca com o git.

#### O SQL saiu de replay real, e o replay real foi feito

Com o Docker de pé, `prisma migrate diff --from-migrations …
--shadow-database-url` replayou as cinco migrations anteriores num shadow DB
vazio e devolveu o delta — **é o único caminho que produz o `DROP COLUMN`**; o
`--from-empty` da Fase 4 devolve o schema inteiro e não sabe o que saiu.
Depois: `migrate deploy` aplicou no banco local, cujas 30 linhas de
`DailyMetric` tinham a coluna preenchida pelo seed — o `DROP` foi sobre dado
real —, o diff contra o banco vivo devolveu **só** o `News_sourceUrl_key` que o
baseline sempre deixou de fora, e as **seis** migrations replayadas do zero
contra o schema deram *"No difference detected"*. O `migrate dev` ficou de fora
de propósito: com a deriva conhecida do baseline, ele pediria reset. O ER foi
conferido renderizando no Mermaid 11 (443 KB de SVG), não só pelo parser da
guarda.

**1.015 → 1.018 testes na API** (71 suítes). Web inalterado em 683. Nenhuma
mudança em `src/`.

### 63. A verificação pós-merge do 5a: o seed não era tipado por ninguém ✅ 2026-09-12

> Sobre a árvore mergeada (`b726d4c`), a pergunta dos itens 39, 52, 57 e 61 —
> *o que ficou de fora?* — feita a um PR só de schema.

**O que foi conferido e está em ordem:** #181 mergeado na `dev` com os oito
checks verdes, e CI, CodeQL e Gitleaks verdes no push do merge (o Gitleaks com
**0 commits varridos** — quarta medição do buraco do §16); a `dev` a 0 da
`main`; nenhum leitor vivo do `aiTokensUsed` (os quatro `findMany`/`findFirst`
do `metrics.service` são sem `select`, e o resto é histórico, plano e
comentário de guarda); nenhuma lista de tabelas em prosa fora das duas
guardadas (README, `presentation.md`, `setup.md`, `db-baseline.md` e os outros
cinco diagramas não enumeram models); as quatro guardas de schema verdes na
árvore mergeada; `migrate status` em dia no banco local; e o **seed rodando
limpo** sobre o schema sem a coluna.

#### O achado: `prisma/seed.ts` fora de todo `tsc`

O `tsconfig.json` do `packages/database` inclui só `src/**/*.ts`, o pacote
**não tinha script `typecheck`** (o `turbo typecheck` rodava 5 tarefas: três
typechecks e dois builds de dependência), e `prisma/seed.ts` e
`prisma/cleanup-news-duplicates.ts` rodam por `tsx`, que não tipa. **Esquecer
a linha do `aiTokensUsed` no seed passaria por lint, `typecheck` e a suíte
inteira** — o seed morreria em runtime, num container novo, no
`dev-bootstrap.sh`, com `Unknown argument`. É o buraco da Fase 4 (schema muda,
suíte verde) numa terceira forma: lá o esquecimento quebrava produção; no 5a,
não quebrava nada; aqui quebra o ambiente de quem chega.

Entrou `tsconfig.typecheck.json` — o mesmo desenho do `tsconfig.tests.json` da
API: estende o `tsconfig.json`, `noEmit`, `rootDir: "."`, e inclui `src/**/*.ts`
mais `prisma/*.ts` — e o script `typecheck`. O `turbo typecheck` passou de **5
a 6 tarefas**, e o `ci.yml` já o roda. Visto reprovando com a linha de volta:
`TS2353: 'aiTokensUsed' does not exist in type DailyMetricCreateInput`.

#### O que fica escrito para o 5b

- **A retenção está em prosa em três lugares sem guarda** — `S8` do
  `data-flow.mermaid`, a linha 8 do `pipeline-sequence.mermaid` e "Pipeline
  Diário" do `apps/api/CLAUDE.md`. Os 365 dias do `AuditEvent` envelhecem os
  três; o `diagram-drift` compara etapas, não retenção.
- **`response-schema-contract` lê colunas do `Prisma.dmmf`** e as duas guardas
  de coluna do 5a leem o `.prisma` por regex (a da Fase 4 precisa da regex
  porque o DMMF não expõe `@@index`). Modos de falha da regex conferidos —
  `@map`, `IF EXISTS`, prefixo de schema — e todos reprovam **alto**. Não é
  defeito; é a mesma pergunta em dois dialetos.

Sem mudança em `src/` nem em teste; contagem em **1.018 / 683**.

### 64. Fase 5, PR 2 de 3 — a API: quem escreve a auditoria, o heartbeat, a saturação e a leitura dos erros ✅ 2026-09-12

> **§9 do plano de observabilidade, segundo dos três PRs.** O 5a deixou duas
> tabelas sem escritor e uma coluna a menos; este PR é quem escreve
> `AuditEvent` e `DailyUptime`, quem lê o `ErrorEvent` (que a Fase 4 gravava e
> ninguém lia), e o quarto sinal de ouro. As telas são o 5c.

#### O que entrou, e o que a linha 7b do §19 não listava

- **`GET /api/admin/errors`** — o `ErrorEvent` agrupado por fingerprint na
  janela (`24h`/`7d`): contagem somada, horas distintas, mensagem e
  `lastRequestId` da hora mais recente, mais as três distribuições (categoria
  com **as seis fatias sempre**, severidade, origem). Agrega em memória com
  teto de 5.000 linhas e `truncated`; o gatilho de p95 já estava no §16.
- **`GET /api/admin/audit`** — **não estava no plano.** A §9 nomeava a leitura
  do `ErrorEvent` e calava sobre a da auditoria; sem ela, o 5c abriria rota na
  API num PR de web, ou a tabela nasceria sem leitor. Só o `actorId`, nunca
  e-mail. Com três subgrupos sob `/api/admin`, as duas linhas de proteção
  subiram de `pipeline.ts` para `routes/admin/index.ts`; os filhos herdam o
  `preHandler` e a guarda da matriz continua a mesma.
- **O ator atravessa BFF → cron → API por `x-actor-id`.** O
  `run-pipeline` põe o `User.id` da sessão no cabeçalho ao reentrar no cron,
  o cron repassa, e o `POST /api/jobs/daily-pipeline` grava
  `pipeline.triggered` — `targetId` só com `outcome: 'started'`; nos outros
  dois desfechos o id do run existente vai no `context`. O cron da Vercel não
  manda o cabeçalho e o disparo agendado não produz linha. Valor malformado é
  **400** (`ACTOR_ID_INVALID`, `internal`), não silêncio. O
  `DELETE /api/news/:id` grava `news.deleted` com o `sub` — conferido
  **antes** de apagar, via `requireSubject` novo em `plugins/auth.ts` (a
  cópia de `favorites` virou a função) — e o 404 também grava.
- **Saturação no `/api/metrics/http`**: memória residente / 512 MB, atraso do
  event loop (histograma do `perf_hooks`, ligado no plugin de observabilidade)
  e horas do plano no mês (soma do `DailyUptime`) / 750 — cada uma com teto e
  razão já calculados. A rota deixou de ser exceção no `shared-type-contract`
  e ganhou `HttpMetrics` em `packages/types`.
- **O heartbeat do `DailyUptime`**: crédito de segundos inteiros a cada 5 min
  com o resto guardado, meia-noite UTC dividida entre os dois dias, tique que
  falha não avança o crédito, `onClose` com o prazo do `ErrorEvent`. E
  **outbound-only**: escreve no banco e não faz HTTP — o keep-alive de volta
  seria o oposto do que o 5a decidiu.
- **As três colunas** (`newsApiCount`, `rssCount`, `cleanupCount`) no
  `dashboardTodaySchema`, e o `response-schema-contract` estendido ao
  `DailyMetric` — com `id`, `date`, `newsByCategory` e `createdAt` omitidas
  com motivo, e uma asserção de que o `aiTokensUsed` não voltou.
- **Etapa 8 com os 365 dias do `AuditEvent`**, e as retenções de notícia, log
  e artigo viraram constantes nomeadas (eram literais na etapa).

#### Três decisões que o plano não tinha escrito

**O ator vai em cabeçalho, e é lido depois do segredo.** O primeiro salto
(BFF → cron) é `GET`, que não carrega corpo; e um `body` no `POST` quebraria
todo chamador que hoje não manda nenhum — o Fastify entrega `null` ao
validador quando não há corpo e `.default({})` do Zod só cobre `undefined`
(é por isso que toda suíte da `renormalize-news` manda `payload: {}`). E não é
schema de `headers`: o `validatorCompiler` do type provider devolve o objeto
parseado e o Fastify o põe **no lugar de `request.headers`** — um `z.object`
ali apagaria o `authorization`. Armadilhas 31 e 32 do §17.

**O heartbeat vive no `server.ts`, não no `buildApp`.** A herança do 5a pedia
"o mesmo prazo do flush do `ErrorEvent`" no `onClose`, e esse flush mora num
plugin do `buildApp`. Copiar o desenho custaria uma ida ao banco por suíte:
o buffer do `ErrorEvent` quase sempre está vazio em teste, mas o heartbeat
**sempre** tem delta — 71 suítes × 2 s de prazo contra um banco que não existe
no CI. O cron interno já vive no `server.ts` pelo mesmo motivo; a fiação tem
guarda pelo parser. Armadilha 33.

**O lag do event loop sai sem a resolução.** `monitorEventLoopDelay` registra
o intervalo entre disparos do timer, não o excesso — com 10 ms de resolução o
p50 cru é ≈ 10 no Linux e ≈ 25 no Windows, o que numa tela leria como
lentidão. Sai `max(0, percentil − resolução)`, com `resolutionMs` ao lado.

#### A guarda de retenção, e o script que media guardas e estava errado

A herança do item 63 — retenção em prosa em três lugares sem guarda — dava a
escolha entre guarda derivada e tocar à mão; a resposta foi as duas.
`tests/docs/retention-drift.test.ts` compara os dois diagramas, os dois
`CLAUDE.md` e os dois READMEs com as seis constantes, **nas duas direções**:
frase ausente reprova, número velho ao lado do novo reprova. É a família do
`13` dos feeds.

**As oito guardas novas foram vistas reprovando antes de servir**, com um
script que muta, roda a suíte e restaura — e **o primeiro passe do script disse
"passou verde" para as quatro primeiras**. O defeito era do script: os códigos
ANSI do vitest entre `Tests` e o número quebravam o regex de `failed`, e o
CRLF do `server.ts` fez uma mutação não acontecer. Sétima ocorrência da
família "a guarda vê caractere, não intenção", desta vez na ferramenta que
confere as guardas. Armadilha 34.

**1.018 → 1.098 testes na API** (71 → 77 suítes), **683 → 685 no web**. O
`DashboardToday` ganhou três campos, o fixture do web foi ajustado, e o
`metrics.service` parou de duplicar `WeeklyMetrics`/`DashboardMetrics`
localmente. O nome do cabeçalho do ator tem guarda de **costura**: a suíte da
API lê os dois arquivos do web que o escrevem, porque cada lado sozinho
continuaria verde depois de um rename.

> **Achado de raspão, ao rodar o ritual:** `error-handler.test.ts` caiu na
> coleta em **2 de 5** execuções do `pnpm test` da raiz (`Hook timed out in
> 10000ms`, 28 testes pulados) e passava sempre sozinha. É a única suíte que
> importa `src/app` **dentro** do `beforeAll`, então a transformação do grafo
> conta contra o prazo do hook — e com a suíte do web rodando ao lado pelo
> `turbo`, estourou. Ganhou 30 s de prazo com o motivo escrito. Não é do 5b;
> é o CI que ficaria vermelho por acaso.

### 65. A verificação pós-merge do 5b: a rota em memória passou a depender do banco, e a janela cortava a hora parcial ✅ 2026-09-13

> Sobre a árvore mergeada (`ce130bb`), a pergunta dos itens 39, 52, 57, 61 e
> 63 — *o que ficou de fora?* — feita a um PR que escreve trilha, lê tabela
> e mede saturação. O método é enumerar, não reler o diff.

**O que foi conferido e está em ordem:** #184 mergeado na `dev` com os oito
checks verdes; CodeQL e Gitleaks verdes no push do merge (o Gitleaks com **0
commits varridos** — quinta medição do buraco do §16); a `dev` a 0 da `main`
e 26 à frente. As enumerações: **toda mutação com sessão de admin deixa
trilha** (só há uma, o `DELETE /api/news/:id`; o disparo do pipeline deixa
quando há ator); **todo leitor de `sub`** passa por `requireSubject`, exceto
`account`, que exige e-mail junto e ficou próprio de propósito; **os dois
`setInterval` de `src/`** têm `unref()` e `onClose` com prazo; **as seis
retenções do `packages/database/CLAUDE.md`** batem com os seis `deleteMany`
da etapa 8 (a guarda de retenção já as cobre); o smoke E2E não dispara o
pipeline, então a trilha de produção não ganha linha de robô; e a prosa em
"PR 5b" que sobrou no `schema.prisma` é histórico correto.

#### Os dois achados, e os dois são da saturação e do leitor

**1. A saturação pôs o banco no caminho da única rota que respondia sem ele.**
O `/api/metrics/http` é em memória **de propósito** — responde "a API está
devolvendo erro agora?" justamente quando o banco é o suspeito —, e o 5b
deixou o `aggregate` do `DailyUptime` sem `catch`: banco fora ⇒ a rota
inteira em 500, com latência, tráfego e erro perdidos junto com as horas do
plano. Vale também na janela da promoção: o deploy do Render e o
`migrate.yml` correm em paralelo, e a tabela pode não existir nos primeiros
minutos da versão nova. Hoje `saturation.plan` é **`null`** com um `warn`
quando o banco não responde, os outros três sinais saem, e o tipo
compartilhado diz isso à tela (`plan: {...} | null` — desenhar "indisponível",
nunca zero). Só `warn`, pela mesma decisão do heartbeat: banco fora já vira
`ErrorEvent` por toda rota que responde 500.

**2. A janela do `/api/admin/errors` cortava a hora parcial.** A tabela guarda
um balde por hora e a leitura comparava `windowStart >= now − 24 h`: com
`now` às 15:30, o balde das 14:00 de ontem — que contém ocorrências das
14:30 às 14:59, **dentro** da janela — ficava de fora inteiro, porque começa
antes dela. Até 59 min de "24h" sumiam sem sinal. O piso agora é a hora cheia
que contém o início da janela (`windowStartFor`), e o `since` da resposta
diz o valor de fato usado.

**As duas guardas foram vistas reprovando** com o mesmo script do 5b (já
consertado): sem o piso, dois testes da janela; relançando a falha do banco,
o teste da rota que exige `plan: null` com os outros sinais intactos.

#### O que fica escrito para depois

- **`POST /api/jobs/renormalize-news` com `dryRun: false` muta o acervo sem
  ator.** É a única mutação por `JOB_SECRET` que reescreve dado de produto, e
  não tem BFF — quem a chama é operador com o segredo, não uma sessão. Não é
  trilha de admin hoje. **Gatilho:** o primeiro BFF para ela; aí entra
  `news.renormalized` no tuple, com o ator.
- **`authz_change` da §3.2** (o `role` gravado a cada sign-in por
  `roleForEmail()`) continua sem evento. Nasce no web, não na API; é assunto
  da 7b/7c.

**1.098 → 1.099 testes na API**; web em 685. Sem migration, sem env nova.

### 66. O Dependabot lia a `main`: doze PRs em dois dias, e a configuração na branch errada ✅ 2026-09-14

> Não é fase; é a esteira da Fase 10 (item 47) mordendo de volta, e o registro
> existe para a próxima segunda-feira não ser uma surpresa.

**O que aconteceu.** Seis PRs do robô contra a `main` na segunda de manhã
(#186–#191). A correção `target-branch: dev` de 09/09 (`fc15263`) só tinha
chegado à `dev` — e o Dependabot lê o `.github/dependabot.yml` da branch
**padrão**. O `CLAUDE.md` dizia *"é esse campo que sumiu"*; o campo nunca
tinha chegado. Com a promoção pausada, seriam seis por semana até o fim do
plano.

**O que foi feito, em dois PRs.** #192 (`dev`) estendeu a lista de `ignore`
com os cinco majors que reprovaram ou contrariam decisão escrita —
`@fastify/*` (o `checkVersion` recusa contra o fastify 4; substitui a entrada
só do helmet), `pino` (pinado em 9.14.0 para haver uma cópia só ao lado do
`pino@^9` do fastify — o #188 passou no CI, e é por isso que precisa da lista),
`eslint-config-next` (acompanha o `next`), `eslint` (flat config é migração)
e `lucide-react` (0.x → 1.x renomeia ícone) — e corrigiu a frase do
`CLAUDE.md`. **#193 (`main`) levou o arquivo sozinho**: um commit, um
arquivo, cortado da `main` com `git checkout <branch> -- .github/dependabot.yml`,
para o robô mirar a `dev` sem esperar a promoção.

**A segunda rodada, no mesmo dia, já contra a `dev` (#194–#199).** Quatro
majors reprovaram e entraram no `ignore` pelo mesmo critério — `react`/
`react-dom`/`@types/react*` (acompanham o `next`: o 14 só suporta React 18),
`@types/node` (acompanha o runtime, Node 22 — reprovou o `typecheck` em
`IntervalHistogram`), `typescript` (o 7 é o compilador novo; migração de
`tsconfig`, parser e `tsx`) e `@vitejs/plugin-react` (exige vite 6+; sobe
com o vitest, que fica fora da lista de propósito). Dois ficaram verdes e
abertos para decisão humana: #196 (actions) e #194 (`fastify-plugin` 5 → 6).

**O efeito colateral do #193, e o terceiro estado que os documentos não
cobriam.** Um PR só na `main` deixou as duas branches **divergentes** — a
`dev` 30 à frente e 2 atrás. O par de comandos do `CLAUDE.md` cobria "atrás"
(fast-forward) e "à frente" (promover); divergida, o `push` é recusado, forçar
apagaria a `dev` e promover seria sincronizar pelo caminho errado. O certo é
**mergear a `main` na `dev` por PR** — diff de conteúdo vazio, porque os dois
lados já tinham o arquivo idêntico —, e está escrito nos dois lugares.

**Sem mudança em `src/`**; contagem em **1.099 / 685**.

### 67. Fase 5, PR 3 de 3 — o web: as três abas, o arco das horas, e a falha com cara ✅ 2026-09-14

> **§9 do plano de observabilidade, o último dos três PRs — e o maior PR de
> tela do plano, que é por isso que a migration (5a) e a API (5b) não viajaram
> com ele.** O 5b deixou três leituras sem leitor: `GET /api/admin/errors`,
> `GET /api/admin/audit` e a saturação em `GET /api/metrics/http`. Este PR é
> quem as lê. **Fecha a Fase 5.**

#### O que entrou

- **A `/admin/security`** — a terceira aba do §4.1, a décima sexta página do
  produto e a única que o plano inteiro abre. Quatro painéis na ordem em que se
  lê um incidente: o resumo da janela (24 h / 7 d — total, falhas distintas,
  WARN/ERROR/FATAL), a **rosquinha de erro por categoria** com as seis fatias
  fixas na ordem da taxonomia, a **tabela de falhas** no formato da referência
  (busca por código/rota/mensagem, filtro por severidade, filtro por
  categoria, colunas ordenáveis com `aria-sort`, e o `lastRequestId` em
  `<code class="select-all">` — é ele que torna um relato pesquisável no log),
  e a **trilha de auditoria** (ator, ação, alvo, desfecho; só ids, nunca
  e-mail; ação desconhecida sai como veio). O quinto, **invariantes**, é um
  lugar vazio de propósito para a Fase 6. Sem `loading.tsx`/`error.tsx` de
  rota: cada painel carrega em consulta própria e desenha o próprio esqueleto e
  o próprio `role='alert'`.
- **A saúde da API na `/admin`** (`ApiHealth`): o **arco das horas do plano**
  que a §4.3 chama de o mais importante do plano inteiro em custo/benefício,
  memória sobre 512 MB, atraso do event loop, e a instância ("de pé há 3 h 12
  min: 1.284 requisições, 0,08% com erro — a janela zera a cada acordada").
- **Os quatro sinais na `/admin/metrics`** (`GoldenSignals`): requisições,
  latência p95 (com p50 e máximo), erros do servidor e do cliente, a
  saturação compacta e a **latência por rota** em tabela.
- **A linha de KPI com variação** no topo das métricas: notícias de hoje vs.
  média 7 d, duração de hoje vs. média 7 d (subir é pior — vermelho com seta
  para cima), média 7 d vs. 30 d, e a taxa de sucesso **sem chip**.
- **Rosquinhas** para categoria (8), provider de IA (2, com os dias no Groq no
  meio — o gatilho dos três dias de fallback, visível), **ingestão por fonte**
  (NewsData/RSS: as duas colunas gravadas desde a V1 e serializadas desde o
  5b) e o cartão de **linhas apagadas** (`cleanupCount`, a terceira órfã).
- **`SeriesBars`** para o `byDay` do produto, que voltava desde a Fase 8 e
  nenhum componente desenhava; **`WindowSelector`** extraído do
  `product-metrics-client` (três donos agora); **`DonutChart`** e
  **`SaturationArc`** em SVG inline; `chart-colors.ts` com as cinco cores em
  `bg-*` e `stroke-*`.
- **Três rotas no BFF** (`/api/admin/errors`, `/audit`, `/http-metrics`), todas
  por `proxyToApi` com `requireRole: 'ADMIN'`; três fetchers em `lib/api.ts`,
  três hooks em `lib/queries.ts` sob `observabilityKeys`, sem `refetchInterval`.
- **`admin-surface.test.ts`**, pelo parser: todo handler HTTP exportado sob
  `app/api/admin/**` chama `proxyToApi` com o literal `requireRole: 'ADMIN'`;
  exceção é mapa com motivo, `run-pipeline` a única entrada, e um segundo
  teste cobra que a exceção confere sessão e papel à mão. **Vista reprovando**
  sobre as três rotas novas escritas sem o papel — nomeou os três handlers.
- **`admin:capture` com a `/admin/security`**, e o **seed populando
  `ErrorEvent`, `AuditEvent` e `DailyUptime`** — a decisão que o 5a e o 5b
  deixaram para cá.
- **`state-matrix` a 16**, a faixa com três abas (guarda de ordem), o mapa de
  rotas com a página nova, a lista de 401 do smoke com as três rotas.

#### O que o plano pedia e o dado não sustentava

**"Quatro cartões com variação" são três.** `lastMonth` não devolve quantos
dias têm linha, e derivar a taxa de sucesso de 30 dias de `failureDays / 30`
mentiria para o otimista em todo mês com dia sem `DailyMetric` — 29 a 31/08,
com a API suspensa, são três. `kpiDelta` devolve `null` sem linha de base
honesta, e `null` é cartão sem chip, nunca `+∞%`. O limiar de "estável" é o
do arredondamento do texto (0,05%): a primeira versão usava 0,5% e imprimia
`+0,3%` com seta neutra — a contradição oposta a `0%` com seta para cima, e
apareceu escrevendo o teste.

**"Tabela de eventos de segurança" e "lista de erros por fingerprint" são
uma tabela só.** Os eventos da §3.2 nascem como `AppError` com categoria
`authorization` (Fase 3) e vivem no `ErrorEvent` (Fase 4); não há segunda
tabela de onde ler. Duas sobre as mesmas linhas seriam as duas caixas
vermelhas sobre o mesmo run (item 49) em outra forma.

#### O que o plano não tinha, e a tela precisava

**O ritmo do mês.** `hoursUsed / limitHours` no dia 10 diz 32% com a API
ligada 24/7 — o ritmo que esgota as 750 h no dia 31, e foi assim que 29/08
chegou sem aviso. `planPace` projeta `hoursUsed / horas de calendário
decorridas × horas do mês` e escreve sob o arco: *"no ritmo atual, 678 h no
fim do mês (90% do plano)"*. **Antes de 24 h de amostra ela se cala e diz
que se calou** — no primeiro minuto do mês um processo acordado projeta 24/7
(armadilha 24, num gráfico). O acento é o da §4.2: neutro até 80%, laranja de
atenção até o teto, vermelho depois. `plan: null` desenha "Indisponível"
sobre o trilho vazio, nunca zero, com memória e event loop intactos — é a
herança da verificação pós-merge do 5b, com teste.

**O `byDay` é dia UTC.** `date` vem de `toISOString().slice(0, 10)`;
`new Date('2026-09-01')` lido no fuso do navegador vira 31/08 em qualquer
fuso negativo, e a série inteira deslocaria um dia para trás em silêncio — a
armadilha do `Article.date`, em outro campo. `formatCalendarDay` lê em UTC.

**A contagem de rotas em prosa parou de ser escrita.** "15 rotas/páginas"
estava em dois `CLAUDE.md` e quatro comentários de teste; um regex de
contagem reprovaria também sobre "12 rotas" (a baseline) e "9 rotas públicas"
(a API). É a lição do `e2e-flows.test.ts`: onde o número não informa, deixar
de escrevê-lo é a correção. A matriz de estados tem a contagem no
`toHaveLength(16)`, que é onde ela reprova.

**Duas chaves de mensagem saíram** (`dashboard.pipelineDuration`,
`dashboard.successRate`), substituídas pela linha de KPI — o teste de i18n
reprova chave que ninguém lê.

#### A captura achou três, e nenhum tinha sintoma de código

É o padrão do item 50, de novo: build, lint, `tsc` e 750 testes verdes por
cima dos três. O `admin:capture` fotografou as três abas (17/17) e a
inspeção por elemento, a 1440 e a 375 nos dois temas, mostrou:

1. **A legenda da rosquinha atravessava a página inteira.** `flex-1` num
   contêiner de largura cheia punha o valor e a porcentagem a 1.600 px do
   rótulo — "RSS ......................... 320 84%". Largura máxima
   (`max-w-md`), e a legenda volta a ser legível de uma olhada.
2. **Oito categorias sobre cinco cores: Mundo e Saúde no mesmo vermelho,
   lado a lado na legenda.** A §4.3 avisava ("8 é o limite"). Da sexta fatia
   em diante a cor repete **esmaecida** (`opacity-60`, no arco e no ponto da
   legenda) — separa as duas sem inventar cor fora dos tokens, e há teste.
3. **A série por dia era um retângulo de largura inteira.** A API só devolve
   os dias com evento; com um dia de dado numa janela de 30, a única barra
   ocupava a largura toda e o eixo do tempo deixava de existir — a barra
   parecia dizer "o mês" quando dizia "um dia". `fillCalendarDays`
   (`lib/series.ts`) dá um lugar a cada dia UTC da janela, zero onde não
   houve nada; 15/08 → 14/09 com uma barra no fim é o retrato honesto.

Mais dois ajustes de composição: a linha do ritmo do mês ficou centrada sob o
arco (era um parágrafo solto à esquerda do painel), e o painel de saturação
alinha os três blocos pelo centro. A interação foi conferida no navegador
real: trocar a janela dispara `?window=7d`, ordenar por "visto por último"
reordena, o filtro de severidade deixa só o `INTERNAL`, 200 em todas as
rotas e zero erro de console.

**E um achado de raspão que é o item 55 voltando por outra porta:** os **13
PNGs de `apps/web/.admin-captures/`** que entraram na `main` pelo `b94ec6c`
chegaram à `dev` na sincronização do #200 — rastreados, e a captura de hoje os
marcou todos como modificados. O `CLAUDE.md` prescrevia o `git rm --cached -r`
para a promoção; foi feito aqui, porque foi aqui que eles chegaram, e a
remoção viaja para a `main` na promoção como qualquer outro commit.

**685 → 754 testes no web** (71 → 76 suítes); a API fica em 1.099. Sem
migration, sem env nova, sem mudança na API.

### 68. A verificação pós-merge do 5c: nada ligava o caminho que o BFF repassa à rota que a API registra ✅ 2026-09-15

> Sobre a árvore mergeada (`1e596d6`, #201), a pergunta dos itens 39, 52,
> 57, 61, 63 e 65 — *o que ficou de fora?* — feita a um PR que abriu três
> rotas no BFF, uma página e uma ferramenta. O método é enumerar, não reler
> o diff.

**O que foi conferido e está em ordem:** #201 mergeado na `dev` com os sete
checks verdes; CodeQL e Gitleaks verdes no push do merge — o Gitleaks com
**`0 commits scanned`**, sexta medição do buraco do §16; a `dev` a 0 da `main`
e 40 à frente; `git ls-tree origin/dev | check-ignore` **vazio** (os 13 PNGs
saíram de verdade, e nenhum outro artefato ignorado entrou pelo mesmo
caminho); as **8 rotas GET do BFF atrás de sessão** estão todas na lista de
401 do smoke, e as **três abas** estão no `admin:capture`.

#### O achado: os dois lados do BFF eram autoconsistentes, e nenhum lia o outro

**Todo `proxyToApi` repassa um caminho escrito como literal, e nenhuma guarda
de nenhum dos dois apps o comparava com o que a API registra.** Um
`'/admin/error'` passaria no web (o `fetch` é mockado em toda suíte de rota),
passaria na API (que não sabe do web), e falharia **só em produção**, com um
404 que a tela desenharia como "não foi possível carregar" — a classe de
defeito que só o smoke E2E media, e o smoke roda só na `main`, depois da
promoção. O 5c acabara de acrescentar três desses literais.

**`apps/api/tests/security/bff-route-seam.test.ts`**, pelo desenho do
`x-actor-id` (item 64): a suíte da API lê os `route.ts` do web com
`ts.createSourceFile`, extrai o segundo argumento de cada `proxyToApi` como
**padrão** (`${params.id}` → `:param`; `.join(` → catch-all) e o método, e
cobra que cada par case com uma linha do `registeredRoutes(app)`. Caminho
que o parser não consegue ler (variável, concatenação) reprova — o que o BFF
repassa tem de ser legível no arquivo. O `registeredRoutes` saiu de dentro
da `authorization-matrix` para `tests/helpers/registered-routes.ts`: duas
suítes perguntando sobre a mesma superfície, e um segundo parser seria um
segundo lugar para quebrar em silêncio. **Vista reprovando** com o
`'/admin/errors'` trocado por `'/admin/error'` no BFF real: nomeou
`app/api/admin/errors/route.ts#GET → GET /api/admin/error`.

#### Duas listas escritas à mão, e o que cada uma cobre

A lista de 401 do smoke dizia, em comentário, *"rota de admin nova entra
aqui no mesmo PR"*; o `admin:capture` tem `ALL_ROUTES` digitado. As duas
estavam certas hoje — e são a família do `13` dos feeds: a lista continua
verde quando alguém esquece. **`apps/web/tests/lib/hand-written-lists.test.ts`**
deriva as duas do `app/`: toda rota do BFF com `GET` que passa pelo
`proxyToApi` tem de estar na primeira (com `[param]` casando um segmento e
`[...path]` casando o resto), toda `page.tsx` sob `app/[locale]/admin` tem de
estar na segunda — e nas duas direções, para entrada órfã reprovar também.
Vista reprovando com uma rota tirada de cada lista.

#### O que a API mandava e a tela descartava

A família do `errorDetail` do item 49. `ErrorGroup.firstSeenAt` e
`pipelineLogId`, `AuditEventRecord.requestId` e `context` atravessavam a rede
para serem ignorados. Hoje a tabela de falhas diz **"desde {hora}"** sob o
"visto por último" quando a falha atravessou mais de uma hora (é o que
separa um pico de uma falha crônica sem ler a coluna de horas — num balde
só, primeira e última diferem por minutos e a linha seria ruído) e o **run**
da falha de etapa como `<code>` selecionável; a trilha mostra o
**`requestId`** (a mesma razão de ele existir na tabela de falhas) e, no
disparo sem alvo, o **run existente** que vem no `context` — é ele que
responde "então qual?". Conferido no navegador real com o seed.

**Uma nota de ferramenta:** `preview_stop` mata o dev server sem rodar o
`stop` do `dev-with-db`, e o `newranews-db` fica de pé — é o caso do kill
forçado que o vigia cobre em 5 min; `docker compose stop postgres` ao
fechar.

**1.099 → 1.103 na API** (77 → 78 suítes), **754 → 762 no web** (76 → 77).
Sem migration, sem env nova, sem mudança na API além de teste.

### 69. Fase 8 — o log de sucesso: `SUCCESS` deixou de mentir, e o dia que não rodou virou estado ✅ 2026-09-15

> §12 do plano de observabilidade, sobre a `dev` em `1c6857c` (#202
> mergeado; `dev..main` = 0). A mais barata do bloco 3: função pura, sem
> migration, sem rota nova — e a que a Fase 9 exige no ar antes de ligar o
> bloqueio, porque sem ela um dia bloqueado é indistinguível de um dia que
> não rodou.

**O problema, medido antes de abrir:** `PipelineLog.status` é binário e o
pipeline não é. Quatro etapas engolem a própria falha com `WARN` e o run
segue `SUCCESS` (7.5 newsletter, 8 expurgo, 8.5 renormalização, 9 métricas),
o fallback para o Groq é um `WARN` da etapa 6 desde o item 61, e a colheita
degradada é um `WARN` da etapa 1 — um run podia ter **seis coisas erradas**
e reportar sucesso. E havia um terceiro estado que não existia em lugar
nenhum: **o dia em que nada rodou** (01/09, o cron estourando o prazo, o
único sinal sendo o briefing ausente na Home).

#### O que entrou

- **`RunOutcome`** (`packages/types/src/pipeline.ts`): `SUCCESS` ·
  `SUCCESS_DEGRADED` · `FAILED`, e `outcome: RunOutcome | null` +
  `degradedBy: number[]` no `PipelineRunSummary`. **Derivado na leitura, não
  coluna** (§17.19): `services/run-outcome.ts` é função pura sobre o run e
  seus `WARN`, e a listagem lê os `WARN` dos runs da página numa consulta só
  (`warnEventsByRun`); o detalhe deriva dos eventos que já traz. As duas
  portas compartilham o schema, então o campo entrou nas duas.
- **A regra lê `context.warnings`, como o inventário de 15/09 mandou:** só
  `feed-empty` não conta — e a linha mora num lugar só,
  `isDegradingFetchWarning`, chamada pelo `pipelineErrors` da etapa 1 e pelo
  desfecho. Sem isso `SUCCESS_DEGRADED` seria o estado normal (fim de semana
  de um feed de saúde) e deixaria de informar.
- **O resumo no evento final da etapa 9**: `collected`, `sources`,
  `deduped`, `persisted`, `selected`, `provider`, `model`, `promptVersion`,
  `briefingId`, `briefingChars`, `sourcesCited`, `newsletter`,
  `renormalized`, `degradedBy`, `durationMs`. O evento carregava só
  `durationMs`. `newsletter` e `renormalized` valem `'failed'` quando a
  etapa lançou — o service da newsletter não distingue "pulado" de "zero
  assinantes", então "devolveu" e "lançou" é a única distinção honesta.
- **A faixa de 30 dias** (`components/admin/outcome-strip.tsx`): um quadrado
  por dia UTC, verde/contorno laranja/vermelho/vazado, com o `NEVER_RAN`
  derivado **no web** (`lib/outcome-days.ts`) pela ausência de run — a API
  lista o que existe e não sabe emitir ausência. O último run a começar
  representa o dia. `usePipelineRuns` passou a pedir `since: 30, limit: 100`
  (uma requisição para a tela inteira); a lista mostra as últimas 20.
- **O batimento positivo**: "Último briefing há 3 h 12 min", medido do último
  run que **produziu** briefing (não de `runs[0]`), e "atrasado" em tom de
  perigo acima de 24 h.
- **A tela fala em desfecho**: o cartão de status e a pílula da linha dizem
  "Sucesso degradado", e uma caixa diz "Degradado pelas etapas 6 e 7.5"
  (`Intl.ListFormat`, que pediu `ES2021.Intl` no `tsconfig` do web).
- **O seed semeia 27 runs em 30 dias** com eventos: fallback a cada cinco
  dias (o ritmo do `aiProvider` das métricas), uma newsletter falhada, um
  `FAILED` na etapa 6 e **três dias sem run** — o buraco de 29–31/08. Rodado
  contra o banco local, idempotente.

#### Os achados

- **A captura, de novo, na estreia:** no tema escuro o laranja do degradado
  (`ember-500`) e o vermelho do falhou (`danger-400`) eram **a mesma cor a
  olho** num quadrado de 20 px — a família do "Mundo e Saúde no mesmo
  vermelho" do 5c. O degradado virou contorno com miolo fraco: a forma
  carrega o estado. Armadilha 35.
- **`pii-in-logs.test.ts` reprovou uma renomeação inocente** — ele fixa a
  forma literal do contexto da 7.5 (`newsletter.total/sent/failed`), e eu
  tinha hasteado a variável com o mesmo nome. O certo foi manter o nome e
  chamar a cópia de `newsletterSummary`; a guarda está certa em ser
  literal ali.
- **`PIPELINE_RUNS_SHOWN` no `queries.ts` derrubou a suíte inteira do
  componente**: o `vi.mock('@/lib/queries')` das suítes declara só os hooks,
  e uma constante nova ali é o mock parcial mentindo por omissão (Fase 2, de
  novo). A constante mora no componente.
- **`Intl.ListFormat` não compilava** (`lib: ES2017`). Armadilha 36.
- **CRLF:** o checkout tem `autocrlf=true`, e substituição de texto com `\n`
  não casa nada em arquivo CRLF — e falha em silêncio se o script não conta
  ocorrências. O helper de edição desta sessão normaliza e exige exatamente
  uma.

#### O que a §12 pedia e saiu diferente

`NEVER_RAN` não está no `RunOutcome` (é valor de dia, no web); `newsletter:
'failed'` em vez de `'skipped'`; o batimento fica junto da faixa, na seção do
pipeline, e não no cartão de saúde da API. Os três motivos estão no fim da
§12.

**Gatilho numérico que nasce:** três dias seguidos de `SUCCESS_DEGRADED` pelo
mesmo `degradedBy` — hoje visível na faixa e no detalhe.

**1.103 → 1.129 na API** (78 → 79 suítes), **762 → 781 no web** (77 → 78).
Sem migration, sem env nova, sem rota nova.

### 70. A verificação pós-merge da Fase 8: a linha `feed-empty` tinha um terceiro consumidor, e o preview lia uma API que não sabe o desfecho ✅ 2026-09-15

> Sobre a árvore mergeada (`441b8a6`, #203), a pergunta dos itens 39, 52,
> 57, 61, 63, 65 e 68 — *o que ficou de fora?* — por três enumerações, não
> relendo o diff: **quem consome o `status` de um run**, **quem traça a
> linha `feed-empty`**, e **o que a janela da faixa assume**.

**O que foi conferido e está em ordem:** #203 mergeado na `dev` com os oito
checks verdes; CodeQL e Gitleaks verdes no push do merge; a `dev` a 0 da
`main` e 45 à frente; `git ls-tree origin/dev | check-ignore` vazio; as seis
emissões de `WARN` do run têm o `degradedBy.push`; nenhum service fora do
`pipeline.service` chama `logPipelineEvent`; rota nenhuma nova, então a lista
de 401 do smoke e o `ALL_ROUTES` não mudam; a `docs/api.md` já descreve os
dois campos nas duas portas.

#### O terceiro consumidor da linha

**`recordPipelineEvent` gravava todo `WARN` como `PIPELINE_STAGE_DEGRADED`
no `ErrorEvent`** — inclusive o da etapa 1 quando só há feeds vazios. A Fase
8 tinha posto a linha `feed-empty` num lugar só para o `pipelineErrors` e o
desfecho; este era o terceiro consumidor, e o único fora dela: a tabela de
falhas da `/admin/security` dizia `stage-1 · upstream` no domingo de um feed
de saúde, enquanto o desfecho do mesmo run dizia `SUCCESS`. Hoje
`isDegradingWarn` é exportada de `run-outcome.ts` e os três a chamam. O
`PipelineEvent` continua sendo escrito para todo aviso — é o rastro da
sequência de dias vazios, que a Fase 11 lê. Visto reprovando: o `WARN` com
dois `feed-empty` produzia um `ErrorEvent`.

#### A segunda porta e a janela dos dois deploys

- **O `/dev/dashboard` ainda imprimia `SUCCESS`.** Ganhou `outcome` no JSON
  (o schema é um só) e a página HTML lia `status`. A coluna virou "Desfecho",
  `SUCCESS_DEGRADED` cai na cor de aviso e as etapas vão ao lado.
- **O preview da `dev` quebrava a `/admin`, e a promoção quebraria por
  minutos.** O web da `dev` na Vercel fala com a API de **produção** — a
  `main`, sem a Fase 8 —, e todo run chegava sem `outcome`/`degradedBy`;
  `run.degradedBy.length` morria na primeira renderização. Medido: a API de
  produção responde, e é a de antes. `withOutcome` em `lib/api.ts` preenche
  na fronteira — o `status` como desfecho, e não `null`, que a faixa leria
  como `RUNNING` —, uma vez só, com teste da forma antiga. **Armadilha 37 do
  plano: vale para toda fase que acrescentar campo que o web lê**, e com a
  promoção pausada até o fim do plano isso dura semanas, não minutos.

#### Duas guardas que faltavam, e o gatilho medido

- **Nada ligava a janela da faixa à retenção.** `OUTCOME_WINDOW_DAYS` e
  `PIPELINE_LOG_RETENTION_DAYS` são dois 30 em apps diferentes; abaixar a
  retenção mostraria como "não rodou" o dia cujo run foi apagado.
  `retention-drift.test.ts` lê o fonte do web (como o `bff-route-seam` lê os
  `route.ts`) e cobra `janela ≤ retenção`. Vista reprovando com 31.
- **A fiação do `degradedBy` só tinha guarda por cenário.**
  `run-outcome-wiring.test.ts`, pelo parser: todo `logPipelineEvent(…,
  'WARN', …)` dentro do run tem `degradedBy.push` da mesma etapa no mesmo
  bloco — o caso é a etapa 5.5/6.5 da Fase 9 escrevendo o aviso e esquecendo
  o `push`. Vista reprovando com o `push(8)` removido.
- **O gatilho da fase era visível e não era medido.** `degradedStreak`
  conta **runs** seguidos degradados pela mesma etapa (um dia sem run não
  quebra — não diz que o provedor voltou; o de hoje ainda `RUNNING` não
  conta), e a tela escreve "Degradado pela etapa 6 há 3 execuções seguidas"
  a partir de `DEGRADED_STREAK_TRIGGER`. Abaixo disso a linha não existe —
  linha que aparece a cada dia degradado ensina a ignorá-la.

#### O terreno da Fase 11

O inventário da §15 foi reconferido contra a árvore mergeada e é o de maior
desvio até aqui: `latencyMs` não é medido; `fetched` por feed não sai do
provider; `kept` como "sobreviveu ao dedup" mede quase nada (o dedup é por
URL); a escrita não cabe na etapa 1 se `kept` for "novo para o acervo";
`createMany` + `skipDuplicates` faz o primeiro run do dia vencer, contra a
regra da Fase 8; e a `OutcomeStrip` é tipada no desfecho do run. Fim da §15;
branch `observability/fase-11-source-health` cortada do #203.

**1.129 → 1.141 na API** (79 → 80 suítes), **781 → 792 no web**. Sem
migration, sem env nova, sem rota nova.

### 71. Fase 11, PR 1 de 3 — a migration: `SourceHealth`, a memória que a etapa 1 não tinha ✅ 2026-09-15

> **§15 do plano de observabilidade, primeiro dos três PRs.** Este é *só*
> schema, pela regra da §19 (schema não se reverte com `git revert`): a
> tabela que responde "há quantos dias a Superinteressante está fora?" e
> "esta fonte entrega menos do que entregava?". Quem a escreve — o provider
> cronometrando, a etapa 4 contando o que entrou no acervo, a etapa 8
> expurgando — é o 11b; a tela é o 11c.

#### O que o inventário mandou decidir, e como saiu

O inventário reconferido no fim da §15 (item 70) achou quatro números do
modelo que não existiam no código e deixou o modelo com um desenho a ajustar.
As decisões que são schema foram tomadas aqui:

- **`SourceOutcome` tem três valores, não quatro.** O plano desenhava
  `NOT_ATTEMPTED` como valor gravado — para a fonte removida de
  `rss-sources.ts` e para o run que morreu antes da etapa 1. Mas a escrita
  acontece **depois da etapa 4** (é lá que `kept` existe), então o run que
  morre antes não grava linha nenhuma, e a fonte removida da lista não é
  vista pelo pipeline: **o pipeline nunca emitiria o valor.** É a lição do
  `NEVER_RAN` da Fase 8 — valor que a API nunca emite não entra no tipo; o
  web deriva "não tentada" pela ausência de linha num dia em que outras
  fontes têm linha. Um enum com valor morto custaria cor, forma e chave de
  mensagem para um estado que só existe por ausência.
- **`kept` é "entrou no acervo naquele dia", e não "sobreviveu ao dedup".** O
  dedup da etapa 3 é por URL, e dois veículos com a mesma pauta têm URLs
  diferentes — a fonte que republica o que o G1 já deu não cai ali. O que
  responde "acrescentou ao acervo" é o `skipDuplicates` da etapa 4, e por
  fonte pede um `findMany` das URLs antes do `createMany`. **"Naquele dia" em
  vez de "antes deste run" é o que salva o re-disparo:** o `triggerPipeline`
  só aceita um segundo run depois de um `FAILED`, e um `FAILED` na etapa 6 já
  escreveu as fontes com números honestos — um segundo run que contasse "novo
  para o acervo" acharia tudo gravado e sobrescreveria com zeros. Contando a
  URL que entrou hoje, o segundo run recomputa os mesmos números mais o que
  chegou, e "o último run representa o dia" continua certo sem merge.
- **Sem `@@index([source, day])`.** O `@@unique([source, day])` já serve a
  busca por fonte — é a armadilha 12 do próprio plano, escrita para o
  `ErrorEvent` e ignorada no desenho desta tabela.
- **`pipelineLogId` entrou**, sem FK como no `ErrorEvent`: o run que
  escreveu a linha é o link da tabela para o detalhe da falha (o `feed-failed`
  daquele run continua no `PipelineEvent`), e dentro da janela de 30 dias da
  tela o ponteiro está sempre vivo. Sem FK porque a linha vive 90 dias e o run
  30 — o ponteiro sobrevive a quem aponta.
- **`kind` ficou** (`RSS` · `AGGREGATOR`): derivável de `source === 'newsdata'`
  hoje, mas é o que faz o limite honesto da §15 — a NewsData é um balde que
  agrega dezenas de veículos — ser visível na linha em vez de conhecimento
  tácito.

#### O que saiu por replay, e o que o seed conta

O SQL saiu de `prisma migrate diff --from-schema-datamodel <dev>
--to-schema-datamodel <novo> --script` — **sem banco**, e é o mesmo que
`--from-empty` daria só para o que mudou. Aplicado no Postgres local por
`migrate deploy`; `migrate diff --from-url` contra o schema devolve só o
`News_sourceUrl_key` de sempre. O `prisma generate` rodou sem o dev server no
ar (a DLL do query engine, item 69).

**O seed semeia 27 dias × 13 fontes = 351 linhas**, nos mesmos dias dos runs
da Fase 8: os três dias sem run não têm linha (o pipeline não escreveu), e o
dia `FAILED` na etapa 6 **tem** — a distinção que a tela precisa mostrar.
Estão lá as duas histórias que os gatilhos da §15 existem para pegar, medidas
sobre o banco depois do seed: a **Superinteressante em `FAILED` há 3 dias**
(`ETIMEDOUT`, latência de 30 s — o timeout do feed), mais o episódio de 03/09
com a Veja Saúde e o Drauzio 12–13 dias atrás; e a **Trivela definhando** —
`kept` médio de 7 dias em **2,0** contra **8,0** em 30 (25 %, abaixo dos
30 %), sem falhar nunca. Os dois feeds de saúde ficam `EMPTY` no fim de
semana, que é o normal que não pode acender luz. `kept ≤ fetched` em todas as
351. Idempotente por `createMany` + `skipDuplicates` sobre `(source, day)`.

#### Guardas

Nenhuma nova: as derivadas do schema fizeram o trabalho, e foram vistas
reprovando antes de migration, ER e `CLAUDE.md` existirem — **nove
reprovações** em `migrations.test.ts` (tabela, dois tipos, dois índices, dez
colunas), `diagram-drift` (entidade, colunas, dois enums) e
`schema-docs-drift` (model e dois enums). O `response-schema-contract` só
alcança model com rota, e a rota é do 11b — é lá que `SourceHealth` entra na
lista.

**O que o 11b herda, escrito para não ser redescoberto:** `latencyMs` pede
cronômetro no `fetchSource` e no provider da NewsData; `fetched` por feed pede
o provider devolver um desfecho por fonte configurada (e é isso que faz
`fetchAll` derivar os `warnings` em vez de reconstruí-los); a escrita é
`deleteMany({ day })` + `createMany` numa transação, **uma por run, depois da
etapa 4**, e nunca aborta o run (princípio 1 — `WARN` da etapa 4 com
`degradedBy.push(4)`, que o `run-outcome-wiring` cobra); e a retenção de 90
dias entra na etapa 8 com a constante no service, a frase dos diagramas e a
linha do cleanup do `packages/database/CLAUDE.md` — que hoje diz "a escrita e
o expurgo entram no PR 11b" de propósito.

**1.141 na API, 792 no web** — nenhuma mudança em `src/`.

### 72. Fase 11, PR 2 de 3 — a API: o provider cronometra, a etapa 4 conta, e a rota devolve a série ✅ 2026-09-15

> **§15 do plano de observabilidade, segundo dos três PRs.** Quem escreve a
> tabela do 11a — o provider de RSS devolvendo um desfecho por feed com o
> relógio ao lado, `fetchAll` devolvendo um `SourceFetch` por fonte
> configurada, a etapa 4 contando o que entrou no acervo, a etapa 8
> expurgando aos 90 dias — e quem a lê: `GET /api/admin/sources`. A tela é o
> 11c.

#### Os quatro números que não existiam, e de onde saíram

O inventário da §15 (item 70) tinha medido que **quatro números do modelo não
existiam no código**. Cada um saiu de um lugar decidido:

- **`latencyMs`** — o `allSettled` descartava o tempo. `timedSettled` (o
  mesmo helper nos dois níveis) mede do `fetch` ao parse por feed, e o
  provider inteiro para a NewsData (oito categorias em paralelo). **Mede a
  rejeição também**: um timeout sai com 30.000, e "a Superinteressante demora
  28 s" é o dia anterior ao `ETIMEDOUT`.
- **`fetched` por feed** — o provider contava `result.value.length` só para o
  `warn` e devolvia `items` achatado. Hoje `fetchFromRssWithFailures` devolve
  `outcomes: { source, fetched, latencyMs, failure? }[]`, um por fonte
  configurada, e **`failures` deixou de existir** — com uma entrada por
  fonte, o feed vazio é `fetched: 0` sem `failure`, lido e não deduzido por
  subtração. `fetchAll` devolve `sources: SourceFetch[]` (os 12 feeds mais o
  balde `newsdata`) e **deriva os `warnings` daí**; `FETCH_WARNING_KINDS`
  virou tuple para a guarda enumerar as classes.
- **`kept`** — "a URL entrou em `News` naquele dia", como o 11a decidiu. Um
  `findMany` pelas URLs do run lendo o `createdAt`, **depois** do
  `createMany`: o item que acabou de entrar tem `createdAt` de agora e o que
  um run anterior do dia gravou tem `createdAt` de hoje — a mesma pergunta,
  e é o que faz o re-disparo recomputar números honestos em vez de zerá-los.
  **A atribuição é por identidade do objeto, nunca por `source`**: o
  `RawNewsItem.source` de um item da NewsData é o nome do veículo, que pode
  ser "G1", e o dedup da etapa 3 fica com a primeira ocorrência de uma URL —
  com a NewsData antes do RSS. A matéria do G1 que a NewsData também trouxe
  conta para `newsdata`; é a contribuição **marginal** de cada fonte dada a
  ordem em que o pipeline as consome, e o limite honesto está escrito no
  cabeçalho do service.
- **A escrita** — depois da etapa 4, num `try` que cobre a leitura, a
  montagem e a transação de duas instruções (`deleteMany` do dia +
  `createMany`); o `catch` é `WARN` da etapa 4 com `degradedBy.push(4)`, o
  run segue, e há teste de que a derivação sobre os eventos concorda com o
  resumo. Zero fontes não toca no banco — um `deleteMany` seguido de nada
  apagaria o dia que um run anterior escreveu.

#### Dois achados da implementação

- **A fixture do `pipeline.test.ts` duplicava os literais** de `newsDataItems`
  e `rssItems` dentro de `allItems`, em vez de reusar os objetos como
  `fetchAll` faz. A atribuição por identidade a expôs no primeiro teste: o
  item da NewsData (com `source: 'G1'`) caía no G1. A fixture passou a ser
  como a função é — e é o cenário que a Fase 11 existe para acertar.
- **O `Math.min(fetched, kept)` saiu.** A primeira versão o tinha "por
  construção"; um clamp ali esconderia justamente o erro de atribuição que a
  guarda `kept ≤ fetched` existe para achar. A invariante é cobrada no
  teste, não imposta no código.

#### A rota, e o que ela não faz

`GET /api/admin/sources?days=30` (≤ 90, a retenção) devolve `{ window,
sources: [{ source, kind, days }] }` — **só os dias com linha**, agrupados
por fonte numa consulta ordenada por fonte e dia. Médias, variação,
sequência de falhas e o dia "não tentado" são do web (11c), como o
`outcome-days.ts` da Fase 8. A fonte que saiu de `rss-sources.ts` no meio da
janela aparece com a série terminando no dia da remoção. Mesmo grupo
`/api/admin`, mesma herança de `authPlugin` + `requireAdmin`; as três
guardas de superfície (matriz, `docs/api.md`, contrato) vistas reprovando
antes das três linhas. `SourceHealth` entrou no `response-schema-contract`
com `id`, `source` e `kind` omitidos com motivo (a linha já vem dentro da
fonte que a possui).

#### Guardas

`source-health.test.ts` — a tabela aviso → desfecho **nos dois sentidos**,
sobre `fetchAll` de verdade e não sobre a função de mapeamento (cada cenário
produz exatamente uma classe, e a `Record<FetchWarningKind, SourceOutcome>`
faz o `tsc` reprovar a classe nova sem linha); `EMPTY ≠ FAILED` para a fonte
sem aviso e sem item; `kept` por identidade, por dia, e nunca acima de
`fetched`; a escrita como **uma transação de duas instruções, pelo parser**
— um laço reprova; a retenção; a leitura. `admin-sources.test.ts` (porta e
fio, o teto e o default). O desfecho por fonte no `news-fetcher.test.ts`, os
`outcomes` com relógio no `rss.provider.test.ts` (fake timers, inclusive na
rejeição), a fiação da etapa 4 e o expurgo no `pipeline.test.ts`, e as
quatro afirmações novas mais o terceiro igual no `retention-drift`.

**Vistas reprovando:** as duas mutações do service (o laço no lugar da
transação: 2 falhas; `EMPTY` virando `FAILED`: 4); as três guardas de
superfície sobre a rota nova; o `retention-drift` sobre os quatro documentos;
e a própria suíte do pipeline — pela **quarta vez**, um mock parcial de
`prisma` sem a tabela nova fez a etapa lançar e o dia sair degradado (11
falhas, entre elas os três testes do resumo da Fase 8). A leitura real contra
o Postgres local, sobre o seed do 11a, devolveu as 13 séries com 27 dias.

**1.141 → 1.196 na API** (80 → 82 suítes), 792 no web. Sem migration, sem
env nova; uma rota nova.

### 73. Fase 11, PR 3 de 3 — o web: o painel "Fontes", e a fase fechada na `dev` ✅ 2026-09-15

> **§15 do plano de observabilidade, último dos três PRs.** A tela que
> responde às três perguntas da §15 — "há quantos dias a Superinteressante
> está fora?", "esta fonte entrega menos do que entregava?", "vale a pena
> trocar este provedor?" — sobre a série crua que o 11b serve. **Fecha a
> Fase 11 na `dev`**; o ritual contra produção é do lote, na promoção.

#### O que foi extraído antes de ser copiado

A §15 tinha medido que "a faixa de 30 dias por fonte, mesmo componente da
Fase 8" não era o mesmo componente: a `OutcomeStrip` era tipada em
`DayOutcome`. Duas peças saíram para o admin reusar:

- **`admin/day-strip`** — a casca da faixa (trinta `<li>` de largura fluida,
  `sr-only` + `title`, pontas e legenda opcionais), com `{ key, fill, label }`
  por dia. A `OutcomeStrip` virou o mapeamento do desfecho de run para cor,
  forma e texto; o painel de fontes faz o mesmo com o seu conjunto, e a forma
  carrega o estado (armadilha 35): `EMPTY` **cinza cheio** (a fonte foi
  perguntada e não tinha nada), `NOT_ATTEMPTED` **vazado** (ninguém
  perguntou). A faixa por linha é `compact`, e a legenda mora fora da tabela,
  uma vez. Os nove testes da faixa do run continuaram verdes sem mudar.
- **`admin/sortable-header`** — `useSort`, `sortBy`, `SortableHeader`. A
  tabela de falhas do 5c passou a usá-lo (16 testes verdes sem mudar), e a
  tabela de fontes nasceu sobre ele. `null` ("sem amostra") ordena por último
  nas duas direções.

#### O que é derivado, e por quê aqui

`lib/source-days.ts` é o `outcome-days.ts` desta série. A API devolve, por
fonte, **só os dias com linha**; tudo o mais nasce no web:

- **o dia "não tentada" pela ausência** (`sourceCalendar`, sobre
  `fillCalendarDays`) — a fonte removida de `rss-sources.ts` continua na
  série com o resto vazado, e o dia sem run é vazado em toda fonte;
- **as médias de 7 e 30 dias sobre os dias tentados** — contar o dia em que
  o pipeline não rodou como zero penalizaria a fonte pela falha da API (o
  buraco de 29–31/08 seriam três zeros em cada uma); `FAILED` e `EMPTY`
  valem zero, porque ali a fonte foi perguntada. Caladas abaixo de
  `MIN_RECENT_SAMPLE` (3) e `MIN_WINDOW_SAMPLE` (7): `NaN` compara `false`
  em toda direção (armadilha 24);
- **a sequência de falhas que um dia sem linha não quebra** (`failedStreak`)
  — ninguém perguntou, então não diz que a fonte voltou; é a regra do
  `degradedStreak`. `EMPTY` quebra: a fonte respondeu;
- **os dois gatilhos da §15 como linha, só quando disparam**
  (`sourceAlerts`): `FAILED_STREAK_TRIGGER` = 3 dias e `WITHERING_RATIO` =
  `kept` de 7 d abaixo de 30 % do de 30. A fonte em falha não ganha o
  segundo — uma linha por causa. `role='status'`, não `alert`.

#### A tela

`dashboard/source-health-panel`, na `/admin/metrics` antes dos quatro
sinais: os alertas; a tabela por fonte (fonte e tipo, o estado de hoje,
novas/coletadas hoje, média 7 d, média 30 d, a variação pelo `kpiDelta` de
sempre — célula vazia sem linha de base —, dias em falha, latência do último
dia tentado, e a faixa de 30 dias), ordenável por qualquer coluna, com média
de 30 dias decrescente por padrão; a legenda e as pontas da janela; e a
rosquinha de contribuição por `kept`, com a cauda dobrada em "Outras" a
partir da oitava fonte (o limite da §4.3). **"Indisponível" sobre 404**
(armadilha 37): a rota é nova e o preview da `dev` lê a API de produção.

#### A captura pagou, pela quarta fase seguida

Dois achados sem sintoma de código, sobre o seed do 11a nos dois temas e nas
duas larguras:

- **"Outras 6 fontes" saía em primeiro na rosquinha**, acima da própria
  NewsData: a cauda somada (22 %) era a maior fatia, e a rosquinha reordena
  por valor. `keepOrder`, com as fatias já por contribuição e "Outras" no fim.
- **"novas em 30 d" cortava nas bordas do anel** — a legenda do centro é
  7 px num `viewBox` de 100, e treze caracteres não cabem. Virou uma palavra;
  o título já diz "30 dias".

E uma leitura que **não** é defeito: às 23:32 locais (02:32 UTC do dia
seguinte) a coluna "Hoje" mostrou as treze fontes em "Não tentada", com o
seed terminando na véspera — antes do cron das 11:00 UTC não há linha, e a
faixa do run faz o mesmo com o quadrado de hoje. A `hand-written-lists`
cobrou a rota na lista de 401 do smoke antes de eu lembrar; e o mock de
`fetch` da suíte do `DashboardClient` — que roteia pela URL desde o 5c —
derrubou a suíte inteira lendo `sources.map` de um `DashboardMetrics`, até
ganhar a terceira rota.

#### Guardas

`source-days.test.ts` (20 casos; vistas reprovando com duas mutações — o dia
sem linha quebrando a sequência, e a média contando o calendário: 1 e 3
falhas), `source-health-panel.test.tsx` (10 casos: os dois alertas e só eles,
a tabela com o dia não tentado, a ordenação nas duas direções, a rosquinha
com "Outras" por último, "indisponível" sobre 404, o vazio antes do primeiro
run, a legenda), e no `retention-drift` da API a segunda `janela ≤
retenção`, sobre `SOURCE_WINDOW_DAYS`.

**792 → 822 no web** (78 → 80 suítes), **1.196 → 1.197 na API** (a guarda
nova do `retention-drift`). Uma rota nova no BFF, 32 chaves de mensagem nos
dois idiomas, nenhuma página nova.

### 74. A verificação pós-merge da Fase 11: a coleta real, o nome que sobrou, e o terreno da 6 ✅ 2026-09-16

> Sobre a árvore mergeada (`4fb0127`, #207 — os três PRs em sequência, #205
> às 17:03, #206 às 17:08, #207 às 17:12 UTC), a pergunta dos itens 39, 52,
> 57, 61, 63, 65, 68 e 70 — *o que ficou de fora?* — por três enumerações e
> um ensaio: **quem ainda fala em `failures`**, **quem escreve e quem lê
> `SourceHealth`**, **o que a janela da tabela assume**, e **a coleta de
> verdade** contra os 12 feeds e a NewsData.

**O que foi conferido e está em ordem:** os três mergeados na `dev` com CI,
CodeQL e Gitleaks verdes por PR; a `dev` a 0 da `main` e 53 à frente; `git
ls-tree origin/dev | check-ignore` vazio; **um único ponto de escrita e um
único de leitura** da tabela (`source-health.service.ts`; o seed fora); o
web nomeia a etapa por número ("Etapa 4"), então o `degradedBy: [4]` novo
não pede chave de mensagem; `warnings` continua com o consumidor de sempre
(`categoryForStageFailure` lê `context.warnings`); a lista de 401 do smoke e
o `ALL_ROUTES` já tinham o que precisavam. Gitleaks em **`0 commits
scanned`** no push do merge — **sétima medição** do mesmo buraco
(`--no-merges --first-parent`), dívida com gatilho no §16.

#### O ensaio contra dado real — a coleta, sem IA nem newsletter

Nenhum teste de unidade mede o provider contra um feed de verdade, e a lição
da higiene de texto (item 38) é que correção de dado se ensaia contra o real.
Um script temporário chamou `fetchAll()` e montou as linhas como a etapa 4
faria: **609 itens de 13 fontes em 2,3 s** (68 da NewsData, 541 de RSS),
todas `OK`, latências entre **1,2 s e 2,0 s** — a NewsData a mais lenta
(1.982 ms, oito categorias em paralelo), a BBC a mais rápida (1.196 ms). Zero
avisos. `kept ≤ fetched` nas 13, e **Σ`kept` = deduplicados (598)** — o
cruzamento que o `persisted.count` faria em produção.

**O que só o real mostrou:** a **BBC Brasil traz 41 itens com 10 URLs
repetidas dentro do próprio feed** (a ESPN, 26 com 1). `fetched` conta o que
o feed publicou e `kept` o que sobrou depois do dedup — a diferença de 10
não é perda, é a razão de as duas colunas existirem, e é o primeiro caso
medido em que elas divergem por motivo interno ao feed, e não por
sobreposição com outra fonte.

#### O que ficou de fora, e entrou aqui

- **`fetchFromRssWithFailures` mentia desde o 11b.** A função devolve
  `outcomes` e `failures` deixou de existir, mas o nome sobreviveu em 7
  chamadas e 4 suítes — nome que descreve o que a função *fazia* é a família
  do `13` dos feeds. Hoje é `fetchFromRssWithOutcomes`; `fetchFromRss` (o
  atalho) continua.
- **O `apps/api/CLAUDE.md` dizia "Pipeline Diário (10 etapas)" e listava
  11** — desde a etapa 8.5 (item 38). E dizia "três subgrupos" sob
  `/api/admin` com quatro registrados desde o 11b. Duas contagens em prosa
  que nenhuma guarda alcança (o `diagram-drift` compara etapas nos
  diagramas, não no `CLAUDE.md`); corrigidas.

**Uma leitura que não é defeito, registrada para a próxima sessão não
redescobrir:** o resumo da etapa 9 grava `sources: 45` (veículos distintos
nos deduplicados — a NewsData agrega dezenas) enquanto a tabela nova tem 13
linhas (fontes **configuradas**). São duas contagens de coisas diferentes
sob a mesma palavra; a do resumo é a que a §15 chama de "limite honesto".

#### O terreno da Fase 6 (invariantes), medido contra a árvore mergeada

A próxima do bloco 3 é a 6 (§10); a 9 vai por último. O inventário da §10
é de 23/08 e foi reconferido — o detalhe está no fim da §10. O que muda o
desenho: **as nove viraram onze** (a `AuditEvent` do 5a e a `SourceHealth`
do 11a entraram no expurgo depois de a lista ser escrita, e o orçamento diz
"no máximo 10 consultas"); `STALE_RUN_MS` e `yieldToEventLoop` **não são
exportados**; `metrics.day_recorded` não é uma consulta agregada em Prisma
(agrupar `DateTime` por dia pede SQL cru ou dois `findMany` pequenos sobre
índice); `RecordedErrorCode` é união fechada e precisa do
`INVARIANT_VIOLATED_CODE`; a etapa 9.5 é **etapa nova** (dois diagramas pelo
`diagram-drift`) e a decisão "violação degrada o run?" precisa ser tomada
antes de escrever o `WARN` — o `run-outcome-wiring` cobra o `push`. Branch
`observability/fase-6-invariants`, cortada da `dev` em `4fb0127`.

**1.197 na API, 822 no web** — sem teste novo: renomeação e prosa.

### 75. Fase 6 — as invariantes: "o que deveria ter acontecido aconteceu?", perguntado uma vez por run ✅ 2026-09-16

> A §10 do plano de observabilidade, num PR só (sem schema, sem env, sem
> página nova), sobre `e708b1b` — a `dev` com o pós-merge da 11. Fecha o
> buraco que as etapas 7.5, 8, 8.5 e 9 abrem de propósito: elas engolem a
> própria falha para o run terminar, e nada perguntava depois se o que elas
> deveriam ter deixado está lá. A retenção podia parar por um mês e o
> primeiro sintoma seria a conta do Neon; o dia sem briefing de 01/09 teve
> como único sinal o briefing ausente.

**O que entrou:** a **etapa 9.5** (`services/invariants.service.ts`), entre o
`upsert` da 9 e o `SUCCESS` — **doze** consultas agregadas cedendo o event
loop antes de cada uma: a retenção das **sete** tabelas que a 8 expurga
(limiar = constante + 1 dia), um briefing por dia nos últimos sete, todo
briefing da semana com `BriefingSource`, nenhum `RUNNING` mais velho que
`STALE_RUN_MS` (fora o run corrente), todo dia com run `SUCCESS` com a sua
`DailyMetric` (dois `findMany` de uma coluna, chave em dia UTC), e a
newsletter chegando a alguém nos dias em que havia assinante (`total > 0` e
`sent = 0`). O relatório inteiro é o `context` de um `PipelineEvent` `INFO`;
**cada violação é um `ErrorEvent`** (`origin: INVARIANT`, `WARN`,
`INVARIANT_VIOLATED`, o id no `route`, `category: 'contract'`) — uma linha
por invariante por run. **`GET /api/admin/invariants`** lê o último evento da
9.5 e nunca roda a suíte por pedido da tela; o painel na `/admin/security`
(onde o 5c deixou o lugar) desenha a linha de resumo e a tabela com três
estados por linha — e três estados de painel: indisponível (404 da API de
produção até a promoção), nenhuma verificação ainda (`data: null`), e o
relatório.

#### As decisões que a §10 deixou para a fase, tomadas

- **Doze, não onze — e a décima segunda não é a candidata.** A etapa 8
  expurga sete tabelas e a lista tinha retenção para seis: faltava
  `retention.article` desde 23/08. A guarda deriva a contagem do
  `Promise.all` do cleanup pelo parser. `sourceHealth.day_written` fica de
  fora com o gatilho escrito. O orçamento virou **tempo** (`budgetMs` no
  relatório, 2 s) e **forma** (pelo parser: `aggregate`, `count`, ou
  `findMany` com `select` de uma coluna e sem `include`).
- **Violação não degrada o run; a pergunta que não pôde ser feita, sim.**
  `status` tem três valores — `OK` · `VIOLATED` · `ERROR` — e só o terceiro
  (a consulta lançou) faz a etapa sair `WARN` com `degradedBy.push(9.5)`. A
  linha vermelha mora na tabela de falhas e no painel, não no desfecho do
  dia.
- **Os três exports vieram por mudança de módulo, porque exportar do lugar
  antigo fecharia um ciclo**: o pipeline importa o `invariants.service`, e
  este não pode importá-lo de volta. `STALE_RUN_MS` → `run-outcome.ts`
  (puro), as três retenções inline da 8 → `services/retention.ts`,
  `yieldToEventLoop` → `utils/event-loop.ts` (o renormalizador é fábrica nas
  suítes do pipeline, e um import de valor de lá chegaria `undefined`).
- **O número da etapa é literal nas chamadas** — o `diagram-drift` deriva as
  etapas dos literais e não veria a constante; `INVARIANTS_STAGE` é da
  leitura, com teste cobrando a igualdade.

#### O ensaio contra o banco local, antes de ligar a etapa (armadilha 18)

Quatro reprovaram, **nenhuma pela invariante**: `retention.news` e
`retention.pipelineLog` porque o acervo e os runs locais são de agosto e
nunca passaram pela etapa 8 (como a §10 previu — é a resposta certa);
`briefing.one_per_day` (3 de 7) e `briefing.has_sources` (3 sem fonte) por
causa do seed, que criava um briefing só, sem `BriefingSource`. **O seed se
ajustou**, não a invariante: sete dias de briefing com três fontes cada, e o
evento da 9.5 em todo run semeado — idempotente nas duas pontas (o de hoje
num banco já semeado ganha as fontes; o run já semeado ganha o evento).
Segunda passada: **65 ms** (381 na primeira conexão), duas reprovando, as
duas verdadeiras.

#### Achados no caminho, nenhum do plano

- **`recordError` usava o relógio real, não o da suíte** — dois runs em dias
  diferentes coalesceram numa linha no teste. A hora da linha é a hora da
  pergunta.
- **`pipeline-degraded.test.ts` lia uma lista de status vazia**: as doze
  consultas cedem o event loop uma a uma e o `settle()` de um `setImmediate`
  volta antes do `SUCCESS`. Ganhou o mock do service, como o
  `pipeline.test.ts` — quinta suíte a avisar pelo mesmo caminho do prisma
  parcial.
- **Prosa velha em quatro lugares**: `run-outcome.ts` e seu teste ("quatro
  etapas engolem" — cinco), o `run-outcome-wiring` ("seis dentro do run" —
  eram sete desde o 11b, hoje nove), a etapa 0 ("uma das nove etapas"), e as
  cinco contagens "11 etapas" (dois diagramas, arquitetura, `apps/api/CLAUDE.md`,
  `presentation.md`).
- **A tela, fotografada nos dois temas em 1440 e 375 e com o `ERROR`
  injetado, não teve achado** — a primeira fase desde a 5 em que a captura
  não pagou; a forma carrega o estado desde o primeiro desenho (contorno
  tracejado para "sem resposta").

**1.197 → 1.252 na API (82 → 84 suítes), 822 → 829 no web (80 → 81).** Depois
da 6: a **9 por último** (promover antes dela); 7b e 7c continuam abertas.

### 76. A verificação pós-merge da Fase 6: três frases que sobraram, a guarda de compilação vista reprovando, e o terreno da 7 ✅ 2026-09-16

> Sobre a árvore mergeada (`1152ca0`, #209 — mergeado às 18:30 UTC, CI do PR
> com os seis checks verdes), a pergunta dos itens 39, 52, 57, 61, 63, 65,
> 68, 70 e 74 — *o que ficou de fora?* — por quatro enumerações: **quem lê
> etapa por número** (o detalhe do run, o `/dev/dashboard`, a prosa),
> **quem lê o `route` do `ErrorEvent`** (a tabela de falhas, a `docs/api.md`),
> **quem lê o resumo da etapa 9 por nome** (ninguém no web — o `invariants`
> novo não tem leitor a quebrar, e é o caso bom da armadilha 37), e **o que
> a costura tipo ↔ schema garante** de verdade.

**O que foi conferido e está em ordem:** `dev..main` = 0, 58 à frente; `git
ls-tree origin/dev | check-ignore` vazio; o `/dev/dashboard` imprime
`degradedBy.join(', ')` cru, então um dia degradado pela 9.5 sai "9.5" sem
chave nova; o web nomeia a etapa por número ("Etapa 9.5") e o `context` do
evento vai para um `<pre>`; o `route` da tabela de falhas é só exibido e
buscado, então `retention.news` aparece como veio; `byOrigin` já tinha a fatia
`INVARIANT` fixa desde o 5b. **Gitleaks em `0 commits scanned` no push do
merge — oitava medição** (`--no-merges --first-parent`), dívida com gatilho
no §16.

**A guarda de compilação foi vista reprovando.** Tirei `newsletter.delivered`
do `z.enum` do `invariantIdSchema` de propósito: o `tsc` acusou em dois
lugares — o `assertContract` da rota ("o tipo compartilhado declara campo que
o schema não produz") e o tipo do handler. `Widen<T>` mantém o literal, então
um id que falte no enum não compila. É o inverso do que a armadilha 28 avisa:
aqui a fiação estava guardada e a peça também. Restaurado com `git diff`
limpo.

#### O que ficou de fora, e entrou aqui

- **"Stage 1–9" sobreviveu em três lugares** que a fase não abriu: a
  `docs/api.md` nas duas portas de detalhe do run (`/api/admin/pipeline/runs/:id`
  e `/api/dev/logs/:id`) e o JSDoc de `logPipelineEvent`. A frase era velha
  desde a 7.5 (que já não cabia em "1–9") e ninguém a reabriu; hoje é "0 a
  9.5", com a 0 explicada (o enterro do run morto) e a 9.5 nomeada. Nenhuma
  guarda alcança — o `diagram-drift` compara etapas nos diagramas, não na
  `docs/api.md`.
- **A `docs/api.md` não dizia o que é o `route` de um `ErrorEvent`**, e desde
  a Fase 6 ele tem **três formas**: o padrão da rota na API, a etapa
  (`stage-8.5`) e o id da invariante. Entrou a frase na seção do
  `GET /api/admin/errors`, com o porquê (as três são conjuntos finitos, e é
  isso que dá teto à tabela).

**Uma leitura que não é defeito:** o detalhe do run agrupa eventos
consecutivos por etapa, e a ordem verdadeira desde a Fase 6 é "Etapa 9
(métrica) · Etapa 9.5 (invariantes) · Etapa 9 (resumo)" — o resumo é escrito
depois da 9.5 porque carrega o `invariants`. Três grupos com dois rótulos
iguais; é a ordem em que aconteceu, e a alternativa (mover o resumo para a
9.5) faria a linha que a tela abre primeiro trocar de etapa.

#### O terreno da Fase 7 (7c e 7b), medido contra a árvore mergeada

A 9 vai por último e exige promoção antes; sobram as subfases 7b e 7c, e **a
ordem é 7c antes de 7b** — a §11.2 manda "renderizar o `digest` e
reportá-lo", e o reporte é a §11.3. O inventário está no fim da §11. O que
muda o desenho: **o "10/min" seria um balde único para o site inteiro**
(o BFF de `/api/events` faz `fetch` cru sem repassar o IP do leitor, a mesma
dívida medida do `/api/events`); **nada no web sabe o padrão da rota atual**
num client component (o analytics manda `window.location.pathname` cru), e o
`route` do fingerprint precisa de conjunto finito — a API normaliza, com
guarda derivada de `apps/web/app/**/page.tsx`; **o BFF anônimo nasce fora do
`bff-route-seam`**, que só vê `proxyToApi` (o `/api/events` já está fora);
**o `digest` só existe em erro de servidor**; os quatro `error.tsx` declaram
`error` e leem só `reset`, e usam o `max-w-7xl` da V1; e o `global-error.tsx`
tem o `not-found.tsx` como modelo, com o par de asserções do `state-matrix` a
copiar. Branch `observability/fase-7c-client-error-ingest`, cortada da `dev`
em `1152ca0`.

**1.252 na API, 829 no web** — sem teste novo: prosa.

### 77. Fase 7c — o caminho de ingestão do erro do cliente: a segunda porta anônima, e o gatilho que ninguém tinha lido ✅ 2026-09-16

> A §11.3 do plano de observabilidade, sobre a `dev` em `5881727` (#210
> mergeado; a branch remota estava em `1152ca0` e o passo 1 do ritual a
> realinhou). **API + BFF, num PR só — sem migration, sem env nova, sem
> página nova.** A 7b (os boundaries e o reporter) vem depois e usa esta
> porta; o inventário de 16/09 no fim da §11 acertou o desenho inteiro, e o
> que a fase acrescentou foi o que mediu.

**O que fecha:** um crash de render no web mostrava "algo deu errado" e não
era contado em lugar nenhum — `origin: WEB` estava no enum do `ErrorEvent`
desde a Fase 4 sem ninguém escrever nele. Hoje `POST /api/errors/client`
(**pública e anônima** como o `/api/events`, balde próprio de 10/min) recebe
`{ message ≤ 300, digest? ≤ 64, path }` e o relato vira uma linha de
`ErrorEvent` com `origin: WEB`, `severity: ERROR`, `code: CLIENT_ERROR`,
`category: internal` — **e o `route` é o padrão da página**
(`/[locale]/news/[id]`), nunca o pathname. O BFF anônimo
`app/api/errors/client/route.ts` repassa só corpo e content type, e deixa o
status da API atravessar (inclusive o 429 — é o único que o reporter tem
motivo para ver).

**As decisões que o inventário deixava, tomadas:**

- **O balde de 10/min é um só para o site, e foi aceito.** O BFF não
  repassa o IP do leitor; a alternativa (`x-forwarded-for` escrito pelo
  BFF) mudaria a semântica do `trustProxy: 1` e foi recusada. O décimo
  primeiro leitor a tropeçar na mesma tela no mesmo minuto recebe 429 — mas
  o erro que dez viram já está na tabela, e o coalescimento já faz o `count`
  ser aproximado.
- **A API normaliza o `path`**, em `utils/web-route.ts`: idioma vira
  `[locale]` por **forma** (a lista de idiomas mora no web e não é copiada),
  UUID vira `[id]`, `YYYY-MM-DD` vira `[date]`, e o resultado é conferido
  contra `WEB_ROUTE_PATTERNS` — digitado na API (produção não tem os
  arquivos do web) com **guarda derivada de toda `page.tsx`** pelo mesmo
  helper que o `diagram-drift` passou a usar. O que não casa vai para o
  `unmatched` do `routePatternOf`, importado.
- **`202 { accepted: true }`**, não o `{ recorded: true }` do inventário: o
  relato entra no buffer e vai ao banco no flush de 30 s. O corpo tem tipo
  compartilhado (`ClientErrorReport`, com `assertContract`); a resposta não
  tem leitor e entrou na lista de exceções com o motivo.
- **Um código só de `origin: WEB`.** Dois erros distintos na mesma página
  colapsam numa linha por hora com a mensagem do primeiro; `digest` e `path`
  cru vão no `context`, o `requestId` é o da ingestão.
- **O `bff-route-seam` lê o `fetch` cru** (``fetch(`${API_BASE_URL}/…`)``,
  `method` do objeto de opções) e **nomeia** as duas portas anônimas — lista
  vazia não aprova. Visto reprovando em `/errors/clientt` nas duas asserções.

#### Dois achados fora do inventário

1. **O `shared-type-contract` só varria `200|201|204`, e o `202` passou por
   ele verde.** Ao rodar as três guardas de rota nova, duas reprovaram
   (matriz, `docs/api.md`) e a terceira aprovou uma resposta de sucesso sem
   contrato — o buraco que ela existe para fechar. A varredura virou `2\d\d`
   e aí reprovou. **Armadilha 38**: status de sucesso é a classe, não três
   números.
2. **O gatilho "429 em `POST /api/events` dentro de `GET /api/metrics/http`"
   — escrito desde a Fase 9 no `CLAUDE.md`, na rota e no plano — não era
   observável por rota.** O `RouteStats` contava `clientErrors` por rota e o
   snapshot servia só o `clientErrorRate` **global**: um 429 no
   `/api/events` era indistinguível de um 404 em `/news`, e a 7c herdou a
   mesma frase para a segunda porta. Entrou `clientErrorRate` por rota no
   snapshot, no schema, no `HttpRouteMetrics` e como coluna **"4xx"** na
   tabela de latência por rota da `/admin/metrics` — desenhando "—" enquanto
   a API no ar não manda o campo (armadilha 37, com teste da forma antiga).
   E o teste do teto **lê o snapshot depois do 429**: a resposta do rate
   limiter, enviada de um `onRequest`, passa pelo `onResponse` — medido.
   **Armadilha 39**: gatilho que aponta para um campo se confere lendo o
   campo.

**Lições de ferramenta:** o balde de 10/min é real no `inject` (a suíte de
rota esbarrou nele na décima primeira requisição — cada chamada passou a sair
de um `x-forwarded-for` próprio, e o teto ganhou o próprio teste); o smoke
manda **corpo vazio** de propósito, porque um relato válido gravaria uma
falha falsa na tabela de produção a cada push na `main`; e a captura pediu
`CHROMIUM_PATH` apontando para o headless shell anterior do Playwright, que
a versão instalada não tinha.

**Ensaio local de ponta a ponta, antes da captura:** três relatos válidos
pelo BFF (202), um com query string (400), um com caminho que não é página
(202 → `unmatched`), e o balde estourando no décimo primeiro **através do
BFF** com o corpo da API. Depois do flush, a `/admin/security` mostrou as
três linhas de `origin: WEB` (`/[locale]/article/[date]` com 5,
`/[locale]/news/[id]` com 3, `unmatched` com 1; "Erros por origem: WEB 9") e
a `/admin/metrics` a coluna "4xx" com 30,77 % em `POST /api/errors/client`.
A captura (duas abas, 375 e 1440, claro e escuro) não achou defeito visual
— a primeira fase em cinco em que não achou.

**1.252 → 1.295 na API (84 → 88 suítes), 829 → 840 no web (81 → 82).**
Branch `observability/fase-7c-client-error-ingest`, base `dev`.

### 78. A verificação pós-merge da 7c: o fluxo anônimo que nenhum diagrama desenhava, e o `<script>` que não executa ✅ 2026-09-17

> Sobre a árvore mergeada (`d38fb5e`, #211 — mergeado às 00:26 UTC, os oito
> checks verdes), a pergunta dos itens 39, 52, 57, 61, 63, 65, 68, 70, 74 e
> 76 — *o que ficou de fora?* — por quatro enumerações: **quem lê `origin` e
> `route` do `ErrorEvent`** (a tabela de falhas imprime os dois crus; o
> `/dev/dashboard` não imprime métricas de HTTP), **onde a prosa dizia
> "única"** sobre a porta anônima (nenhuma frase restante), **contagens de
> rota em prosa** (nenhuma), e **o que os diagramas desenham do BFF**.

**O que foi conferido e está em ordem:** `dev..main` = 0, 62 à frente; a
tabela de falhas não tem mapa de rótulo para `origin` nem `code`, então
`WEB`/`CLIENT_ERROR` saem como vieram; `byOrigin` já tinha a fatia `WEB`
fixa desde o 5b (a captura da fase mostrou "WEB 9"); a `docs/api.md` e o
`HttpRouteMetrics` já dizem o `route` em quatro formas e o 4xx por rota.

#### O que ficou de fora, e entrou aqui

- **Os dois diagramas com o BFF diziam "assina um JWT por requisição", e o
  fluxo anônimo nunca foi desenhado** — nem o `sendBeacon` do analytics (V2
  Fase 8), nem o relato de erro. Deriva anterior à 7c, que a 7c dobrou. Os
  rótulos nomeiam as duas exceções e entrou a aresta tracejada
  `Leitura -.-> BFF` ("anônimas, sem JWT") em `system-architecture` e
  `frontend-routes`. O `diagram-drift` compara conjuntos derivados (páginas,
  models, etapas) e não alcança rótulo de nó — prosa dentro de diagrama.
  **Os seis parseiam**, medido pelo parser do próprio Mermaid em Node com
  jsdom (diretório de rascunho fora do repositório: `mermaid@11` + `jsdom`;
  `globalThis.navigator` é só leitura e não se sobrescreve).
- **Gitleaks em `0 commits scanned` no push do merge — nona medição.**

**Nenhum defeito de código.** O rendimento do pós-merge foi o terreno da 7b,
medido contra a árvore mergeada, e **uma armadilha que o inventário de 16/09
tinha escrito ao contrário**:

- **`<ThemeInit />` copiado para o `global-error.tsx` não aplicaria o
  tema** — e a asserção-irmã que o inventário mandava copiar
  (`toContain('<ThemeInit />')`) passaria verde sobre uma tela de crash
  branca no tema escuro. O `ThemeInit` é `<script>` inline; no
  `not-found.tsx` (server component) o navegador o executa ao parsear o
  HTML. O `global-error.tsx` é client component, e o React DOM cria
  `<script>` via `innerHTML` **de propósito para não executar**
  (`react-dom@18.3.1`, `react-dom.development.js:9766`). Saída: um
  `applyStoredTheme()` **leitor** em `lib/theme.ts`, num `useEffect`, com a
  guarda sobre a chamada. **Armadilha 40.**
- **O `<main>` do layout de idioma é só `flex-1`** — não dá contêiner; quem
  dá `container-editorial` é o `admin/layout.tsx`. Só o `error.tsx` de
  `admin/metrics` duplica a casca (armadilha 11 literal); os outros três
  precisam de contêiner próprio, e o certo é o `container-editorial` da V2,
  não o `max-w-7xl` da V1 que os quatro carregam (os dois `loading.tsx` com
  o mesmo contêiner ficam para a 13).
- **Os quatro `error.tsx` são o mesmo componente** (26 linhas, só as chaves
  mudam) — a 7b extrai uma casca e mantém os `t('…')` literais em cada
  arquivo, senão o `i18n-messages` os lê como órfãos.
- **`error.message` de um erro de servidor é a frase genérica do Next** —
  261 caracteres, medida no `app-page.runtime.prod.js` do `next@14.2.35`;
  cabe no teto e não identifica nada. O `digest` é a identidade.
- **O idioma da string fixa sai do pathname** (`localePrefix: 'always'`),
  não do `document.documentElement.lang` — que no render é o `<html>` que
  está sendo substituído.
- **O `bff-seam` exige `signal` em todo `fetch`**; o reporter com
  `keepalive` é o segundo caso legítimo (o primeiro é o analytics), e entra
  em `WITHOUT_TIMEOUT` com o motivo.
- **Como ensaiar um boundary real sem `throw` no produto:** `page.route` no
  `admin:capture` devolvendo `routes: null` em `/api/admin/http-metrics` faz
  o `GoldenSignals` lançar no render → `admin/metrics/error.tsx` → reporter
  → `/api/errors/client` (não interceptado) → a linha
  `WEB:ERROR:CLIENT_ERROR:/[locale]/admin/metrics` na `/admin/security`.

Detalhe em "Inventário da 7b, reconferido depois da 7c", no fim da §11 do
plano. Branch `observability/fase-7b-error-boundaries`, cortada de
`d38fb5e`.

**1.295 na API, 840 no web** — sem teste novo: dois diagramas e prosa.

### 79. Fase 7b — o `digest` chega a um humano: a casca única dos cinco boundaries, o reporter, e o boundary que a ISR nunca alcança ✅ 2026-09-17

> A §11.2 do plano de observabilidade, sobre a `dev` em `943915c` (#212
> mergeado; a branch remota estava em `d38fb5e` e o passo 1 do ritual a
> realinhou). **Só web, num PR só — sem migration, sem env, sem página, sem
> rota nova.** Reporta pelo caminho que a 7c abriu. **Fecha a Fase 7** — e,
> com ela, o que faltava antes da promoção `dev → main`.

**O que fecha:** os quatro `error.tsx` declaravam `error: Error & { digest?:
string }` e **nunca o liam** — só o `reset` era desestruturado. Um crash
mostrava "algo deu errado", descartava o `digest` que localiza o stack no
log do servidor, e não era contado em lugar nenhum. E não existia
`global-error.tsx`: um crash no layout de idioma mostrava o padrão do Next,
sem estilo. Hoje os cinco boundaries passam pela mesma casca
(`components/errors/error-state.tsx`), que desenha o `digest` em texto
pequeno e selecionável sob o botão — o papel do `requestId` no corpo do 500
da API — e chama `useReportClientError` uma vez por montagem, que manda o
`ClientErrorReport` para `POST /api/errors/client` com `keepalive`, sem
nunca lançar.

**As decisões que o inventário deixava, tomadas:**

- **A casca recebe tudo por prop, inclusive as strings.** O quinto
  boundary é o raiz, fora do provider do next-intl (`useTranslations` ali
  lança dentro do boundary — armadilha 9); uma casca que traduzisse não
  serviria para ele. Cada `error.tsx` chama o próprio `t('…')`, literal no
  arquivo, como o `i18n-messages` cobra. `errors.digestLabel` nos dois
  JSONs.
- **`layout='inset'` para o `admin/metrics/error.tsx`**, que renderiza
  dentro do `admin/layout.tsx` — o único dos quatro que já está em
  contêiner (armadilha 11); os outros três ganham o `container-editorial`
  da V2 no lugar do `max-w-7xl` da V1.
- **O tema do `global-error.tsx` é `applyStoredTheme()` num `useEffect`** —
  o leitor novo de `lib/theme.ts`, que aplica sem gravar. O `<ThemeInit />`
  do modelo (`not-found.tsx`) é `<script>` inline e **não executa** quando
  é o React quem o insere num client component (armadilha 40). A guarda
  cobra a chamada, e reprova o `<ThemeInit />` copiado.
- **As strings saem dos JSONs lidos direto, no idioma do pathname, lido num
  efeito.** O inventário pedia "string fixa neutra em dois idiomas"; uma
  cópia derivaria dos JSONs em silêncio, e importá-los custa o que toda
  página já carrega pelo `NextIntlClientProvider`. Não do
  `document.documentElement.lang` (é o `<html>` que está sendo
  substituído) nem durante o render (`window` não existe no servidor, e
  divergir da hidratação dentro do boundary raiz é a falha dupla).
  `localeFromPathname` é pura, em `lib/i18n.ts`.
- **"Uma vez por montagem" mora no hook**, com o `useRef` do `PageView`
  contra o StrictMode; `reset()` remonta, e o mesmo erro no retry é um
  relato novo, coalescido pela API na mesma linha — o comportamento certo.
- **O reporter é a segunda exceção do `bff-seam`**, com o motivo: sem
  `signal`, porque um prazo abortaria a única tentativa de um relato que
  sai durante uma navegação que acabou de falhar.
- **O `admin:capture` fotografa o boundary como rota permanente**
  (`admin-metrics-error`, opção `breakBff`): intercepta o BFF dos sinais de
  ouro com `routes: null`, o `GoldenSignals` lança no render, o boundary
  renderiza — sem `throw` no produto. O inventário dizia que o script "já
  tinha `page.route`"; não tinha.

#### O ensaio, e o que ele corrigiu no inventário

**Os três saltos para o erro de cliente** (build de produção — o overlay do
dev cobriria a foto): quatro capturas do boundary (375/1440, claro/escuro),
**quatro `202`** na API — um por montagem, nenhum dobrado —, nenhuma linha
`bff.errors.client`, e depois do flush a `/admin/security` com
`CLIENT_ERROR · INTERNAL · WEB` em `/[locale]/admin/metrics`, **4
ocorrências em 1 hora**. **O erro de servidor, com `digest`**: um `throw`
temporário no corpo da `admin/metrics/page.tsx`, guardado por variável de
ambiente e nunca commitado — "Referência do erro: 1475300246" na tela, e a
linha `WEB` com `context: { digest: "1475300246" }` e a `message` sendo a
**frase genérica do Next**, 261 caracteres: o digest é a identidade.

⚠️ **O inventário dizia que, com a API parada, `/pt-BR/news/<id>` "cai no
`news/error.tsx`". Não cai — cai na 500 estática do Next, em qualquer
navegação.** Medido três vezes: API parada (dois `digest` no log, um do
`generateMetadata` e um do corpo, e a 500 preta); API de pé com `throw` no
corpo, navegação direta (**HTTP 500**, mesma tela); e navegação de cliente
a partir do acervo (o RSC devolve 500 e o roteador cai para navegação
dura). As duas páginas de detalhe são ISR, e **erro durante a geração é "a
geração falhou"**, não "renderize o boundary" — o `error.tsx` do segmento
só entra no erro de render do cliente, que não tem digest. **Onde o digest
chega a um humano é nas páginas `force-dynamic`** (admin, conta,
favoritos), e é lá que o ensaio o viu. A saída para as duas ISR é decisão
sobre ISR e SEO (o que o CDN cacheia de um render de erro), fora do escopo
dos boundaries — dívida com gatilho no §16, **armadilha 41**.

**Lições de ferramenta:** (1) a guarda que lê prosa reprovou a explicação —
`not.toContain('ThemeInit')` viu o JSDoc que explica por que o
`<ThemeInit />` não está lá; tirar comentário antes de perguntar
(armadilha 27, sétima vez); (2) o Docker Desktop caiu **três vezes** ao
subir, pelo `.sock` órfão de duas pastas diferentes (`Docker/run` e
`docker-secrets-engine`) — cada tentativa que morre recria a pasta que
alcançou e deixa órfão novo; o que resolveu foi renomear **as duas** de uma
vez, com tudo parado, e subir uma vez só; (3) o cache de `fetch` do Next
serviu uma matéria inteira com a API parada — um id nunca buscado é o que
mede a falha de transporte; (4) o `breakBff` troca o `data` inteiro, então
o primeiro campo lido é quem lança (`toLocaleString` de `undefined`), não o
`routes.length` previsto — mesmo desfecho.

**Custo em guarda:** `report-client-error.test.ts` (11), `error-state.test.tsx`
(6), `i18n.test.ts` (3), `theme.test.ts` (+3), `state-matrix` (+2),
`a11y-guards` (+1), `bff-seam` (a exceção). Seis quebras de propósito, seis
reprovações. **840 → 866 no web (82 → 85 suítes); 1.295 na API.** Branch
`observability/fase-7b-error-boundaries`, base `dev`.

### 80. A verificação pós-merge da 7b, e o lote da promoção medido: a Fase 7 não deve nada, e o lote começa na 4 ✅ 2026-09-19

> Sobre a árvore mergeada (`79655d1`, #213 — mergeado em 19/09 00:08 UTC,
> os oito checks verdes; Gitleaks em **`0 commits scanned`** no push do
> merge, décima medição). A pergunta de sempre — *o que ficou de fora?* —
> por quatro enumerações, e uma quinta que a pergunta do dono do projeto
> impôs: **falta alguma coisa da Fase 7 antes da promoção `dev → main`?**

**As enumerações, e o que está em ordem:** quem lê `error.digest` (só a
casca, com guarda); todo `error.tsx` sob `app/` mais o `global-error.tsx`
passam pela casca (guarda do `state-matrix`, vista reprovando na fase);
prosa dizendo "quatro `error.tsx` que nunca leem `error`" ou "não existe
`global-error.tsx`" fora do registro histórico — **nenhuma** (a §1 do plano
é a inspeção de 01/09, datada, e fica); diagramas, READMEs e `docs/api.md`
sobre boundary — só a `docs/api.md` da 7c, correta. Suíte inteira verde na
árvore mergeada: **1.295 na API, 866 no web.**

#### O que ficou de fora, e entrou aqui

- **O §18 não tinha linha para "error boundary novo".** As guardas existem
  desde a 7b (casca única, `applyStoredTheme()` pela chamada, `h1` só na
  casca, chaves literais); a tabela do que cada mudança custa não as
  nomeava — e é a tabela que uma sessão fria lê antes de criar um
  `error.tsx`. Entrou, com o que **nenhuma** guarda cobre (armadilha 41).
- **Três frases do plano diziam que o lote da promoção "começa na Fase 3".**
  A 3 foi promovida em **09/09 no #168** (`d092987` é ancestral da `main`;
  `setNotFoundHandler` está lá) — o primeiro PR do lote é o **#175**, o
  pós-merge dela. O corpo do PR de promoção escrito a partir daquelas frases
  anunciaria como novidade uma taxonomia que está no ar há dez dias.
  Corrigidas as três (§11 duas vezes, §19), e a nota do §2 que dizia "a
  próxima é a Fase 3" desde 07/09 — dez fases depois de ela ter fechado,
  numa tabela que afirma não descrever progresso.
- **A dependência da 7b na 7c não estava na tabela do §2** (`1 (7a) · 4
  (7c)`); entrou `· 7c (7b)`.
- **A armadilha 41 entrou no `CLAUDE.md` raiz**, na lista das que já
  custaram caro: é comportamento do Next que vai morder de novo na primeira
  página ISR nova, e a lista da raiz é a que toda sessão lê.

#### O lote da promoção, medido — e a resposta à pergunta

**A Fase 7 não deve nada.** A §11 fecha quatro coisas — o crash mostra
"algo deu errado", o `digest` não é descartado, o crash é contado, e o
crash no layout raiz não mostra o padrão do Next — e as três subfases
estão mergeadas (7a #160, 7c #211, 7b #213), cada uma com as guardas do
§18 e o pós-merge feito. O que sobra é **decisão sua**, registrada com
gatilho no §16: o erro de servidor nas duas páginas ISR de detalhe
(armadilha 41), que é ISR/SEO e não boundary. Nada a fazer antes de
promover.

**O que a promoção `dev → main` carrega, medido em 19/09:**

- `dev..main` = **0** (a `main` não tem nada que a `dev` não tenha);
  `main..dev` = **66 commits, 30 PRs**, do #175 ao #213 — as Fases 4 (a/b),
  5 (a/b/c), 8, 11 (a/b/c), 6, 7c e 7b, os seus pós-merges, o ciclo de vida
  dos containers (#183), a guarda do content-type (#175), e dois bumps do
  Dependabot contra a `dev` (#194 `fastify-plugin` 5 → 6, **dependência de
  produção da API**, CI verde; #196 SHAs de actions).
- **Três migrations aplicam juntas** no `migrate.yml` do push da `main`:
  `20260910120000_add_error_events`,
  `20260912180000_add_audit_and_uptime_drop_ai_tokens_used` (com o `DROP
  COLUMN` decidido no 5a) e `20260915180000_add_source_health`. O
  `schema.prisma` muda em 291 linhas. Todas replayadas no Postgres local nas
  suas fases.
- **Nenhuma variável de ambiente nova**: `render.yaml` e os dois
  `.env.example` não diferem entre as branches (o `LOG_LEVEL` da Fase 1 já
  foi no #168). Nada a configurar no Render nem na Vercel antes.
- **Os 13 PNGs de `apps/web/.admin-captures/`** continuam rastreados na
  `main` (`git ls-tree … | git check-ignore --stdin` os lista, todos os 13)
  e **não** na `dev` (0) — o `git rm --cached` do 5c viaja na promoção, como
  o aviso do `CLAUDE.md` previa.
- **O `dependabot.yml` da `dev` tem sete `ignore` de major a mais que o da
  `main`** (react 19 e os `@types`, `@types/node` 26, `typescript` 7,
  `@vitejs/plugin-react` 6 — a segunda rodada, #200). Como o Dependabot lê a
  branch padrão, esses sete **nunca valeram**: até a promoção ele pode
  reabrir qualquer um contra a `dev`. A promoção resolve; se ela esperar,
  é PR só com o arquivo, como o #193.
- **O que muda de comportamento em produção com a promoção** — para o
  ritual saber o que olhar: o `ErrorEvent` passa a ser gravado (flush de
  30 s, `onClose` com prazo), o heartbeat do `DailyUptime` no `server.ts`,
  a etapa 9.5 das invariantes e a escrita de `SourceHealth` no pipeline
  diário, `POST /api/errors/client` e o reporter dos boundaries, o
  `outcome` derivado nas duas portas de listagem, e as três abas do admin
  lendo tudo isso. **A janela do desencontro dos deploys** (Vercel antes do
  Render) está coberta no web por `withOutcome` e pelos estados
  "indisponível" das abas (armadilha 37) — e é o smoke da `main` que a
  mede.
- **Depois do deploy, além do ritual dos três** (Lighthouse, baseline,
  smoke): a **primeira leitura honesta das três abas contra dado de
  produção** — a dívida da Fase 11 da V2 que só a credencial de admin de
  produção fecha —, e o `/api/errors/client` respondendo `202` no ar (o
  smoke manda corpo vazio e mede o `400`).

**Fora do git, uma nota de higiene:** `.claude/worktrees/` tem duas cópias
paradas do repositório de 05/09 (`newra-pipeline-news-collection-…` e
`observability-plan`), ignoradas e sem registro em `git worktree list` —
um `grep` no diretório do projeto acha o plano de duas semanas atrás dentro
delas. Apagar é decisão de quem as criou.

**Sem teste novo: prosa.** 1.295 na API, 866 no web.

### 81. A promoção `dev → main` (#215), cada rodada do CI lida, e o ritual contra produção — com uma frase minha corrigida ✅ 2026-09-19

> **O merge que publica:** #215, `4efbacd`, às **01:06:32 UTC** de 19/09 —
> 68 commits, 29 PRs (#175 → #214), 219 arquivos, as Fases 4, 5, 8, 11, 6,
> 7c e 7b de uma vez. Este item é a leitura de **cada** workflow que o push
> disparou, as sondas contra produção durante e depois da janela dos
> deploys, e o ritual. É a primeira medição contra produção de tudo o que o
> plano fez desde 09/09.

#### As seis rodadas, uma a uma

| Workflow | Resultado | O que o log diz |
|---|---|---|
| **Migrate (produção)** | ✅ | `migrate status` listou as **três** pendentes e saiu com exit 1 (é assim que o Prisma sinaliza pendência; o passo é `continue-on-error`, e o `##[error]` vermelho dentro de um passo verde é cosmético). `migrate deploy` aplicou as três em **01:07:02**, 30 s depois do merge, em 0,2 s: `add_error_events`, `add_audit_and_uptime_drop_ai_tokens_used`, `add_source_health`. "All migrations have been successfully applied" |
| **CI** | ✅ | Lint, Test, Build, `pnpm audit` |
| **CodeQL** | ✅ | JavaScript/TypeScript |
| **Gitleaks** | ✅ (`0 commits scanned`) | **Décima segunda medição, e a maior**: 68 commits entraram na `main` com zero varridos — o `--no-merges --first-parent` do §16, agora sobre o lote inteiro. O conteúdo foi varrido nos 29 PRs; o gate do merge continua decorativo |
| **Smoke E2E** | ✅ **31 passed, 6 skipped**, 15,4 s | esperou os 420 s; os seis pulados são os fluxos de conta e admin sem os quatro segredos, como o workflow imprime. Entre os 31: toda rota `GET` de admin do BFF em 401 (inclusive as **seis** novas deste lote — `errors`, `audit`, `http-metrics`, `sources`, `invariants`, `pipeline/runs`), o `/api/events` anônimo, e **o gêmeo do `/api/errors/client`** (corpo vazio → 400, sem gravar nada) |
| **Lighthouse CI** (`workflow_dispatch`) | ✅ gate verde | abaixo |

#### A janela dos deploys, medida com relógio

- **01:06:32** merge · **01:07:02** migrations aplicadas · **~01:08:00** a
  API nova de pé (`uptime: 74 s` às 01:09:15) · às **01:09** o web novo já
  repassava o 400 da rota nova. **A janela "schema novo × API velha" durou
  ~1 minuto** — o item 80 previa alguns —, e às 01:09 `GET
  /api/metrics/weekly` e `/monthly` respondiam **200** com a forma nova (sem
  `aiTokensUsed`). `/api/health`, `/news`, `/home`: 200 em toda sonda. O
  cron das 11:00 UTC estava a dez horas de distância.

#### Sondas contra produção, anônimas

- **A matriz de autorização vale no ar:** sete rotas de admin da API
  (`/admin/errors`, `/audit`, `/invariants`, `/sources`, `/pipeline/runs`,
  `/metrics/http`, `/metrics/dashboard`) e seis do BFF → **401**. As duas
  portas anônimas com corpo vazio → **400** (o `/errors/client` devolve o
  erro do Zod — `message` e `path` obrigatórios). Rota inexistente → **404
  `{"error":"Not Found"}`**, o contrato da Fase 3. `x-request-id` ecoado e
  respeitado quando enviado; `x-ratelimit-*` presentes; a CSP da API e a do
  web nas duas pontas. **Nenhum relato válido foi enviado de propósito**:
  gravaria uma falha falsa na primeira leitura das abas.
- **Um vislumbre do dado:** `/api/metrics/weekly` → `pipelineSuccessRate:
  0.5` nos últimos 6 dias (três com `pipelineErrors > 0`), `aiProviderUsage:
  { gemini: 6 }`. É a faixa de desfechos da `/admin` que vai dizer o que
  foram — e é a primeira coisa a olhar na leitura com credencial.
- **Higiene da `main`:** 0 PNGs de `.admin-captures` rastreados (eram 13);
  `dependabot.yml` idêntico nas duas — os sete `ignore` passaram a valer.
  **A `dev` foi realinhada por fast-forward** (`dev..main` = 0,
  `main..dev` = 0).

#### Lighthouse — sete rotas, medianas de 3 execuções (artefato baixado, não a tabela impressa)

`/pt-BR` **94** · `/news` **91** · `/article` **94** · `/about` **96** ·
`/en` **95** · `/news/[id]` **96** · `/article/[date]` **95**.
Acessibilidade **100** e SEO **100** nas sete. LCP entre 2,43 s e 3,04 s (a
`/news` é a mais lenta, como em 24/08 — entrega de imagem, §10.6). A
primeira execução da `/pt-BR` saiu em **75** e as duas seguintes em 94/95:
é o padrão da API fria que o aquecimento do workflow existe para tirar da
mediana, e tirou.

**Best practices em 96 em quatro rotas — e o audit é `errors-in-console`:
`Failed to load resource: 402`.** É o `/_next/image`. **A cota de imagem
da Vercel NÃO virou.** Eu tinha escrito o contrário no corpo do #215 ("a
cota virou — a baseline pode ser recapturada") a partir de **uma** imagem
da home respondendo `200 image/webp`; medindo doze imagens distintas depois
do Lighthouse, **12 de 12 respondem `402` com `X-Vercel-Cache: MISS`** — a
que respondeu 200 era um `HIT` da borda, transformada antes de a cota
estourar. **Sonda de cota se faz numa imagem em `MISS`, nunca numa que a
borda já tem** — e o Lighthouse a fez por mim. O 🟡 do `CLAUDE.md` continua
valendo; a baseline visual continua sendo ruído até o período virar. As
três rotas sem foto (`/article`, `/about`, `/article/[date]`) estão em 100.

#### O que a promoção deixa para a leitura com credencial

Tudo o que este lote existe para mostrar só é visível com a sessão ADMIN
de produção, e é o próximo passo: a faixa de desfechos e o batimento na
`/admin` (os três dias com erro da semana), o arco das horas do plano
(`DailyUptime` começou a contar às ~01:08 de 19/09 — o ritmo do mês se cala
por 24 h), os quatro sinais e o painel "Fontes" na `/admin/metrics` (a
`SourceHealth` só ganha a primeira linha no run das 11:00), e na
`/admin/security` os `ErrorEvent` que a API passou a gravar — o
`AUTH_TOKEN_INVALID` das minhas sondas 401 deve ser a primeira linha —, as
invariantes ("nenhuma verificação ainda" até o primeiro run com a 9.5) e a
trilha de auditoria vazia.

#### A terceira rodada do Dependabot, três minutos depois — e uma guarda que nasceu de um erro meu

O `dependabot.yml` chegou à `main` com a promoção e passou a valer: às
01:09–01:11 o Dependabot abriu **cinco PRs contra a `dev`** (#216–#220), o
que o item 80 previa. Cada um lido pelo CI:

| PR | Bump | CI | Causa |
|---|---|---|---|
| #216 | `turbo` 2.10.12 → .13, `@types/node` 22.19 → 22.20 (grupo dev) | ✅ | minor |
| #219 | `@testing-library/jest-dom` 6 → 7 | ✅ | major de lib de teste; suíte verde |
| #217 | **`zod` 3 → 4** — produção da API | ❌ **258 testes** | o `fastify-type-provider-zod` da árvore não fala zod 4: toda rota com schema em 500, OpenAPI sem gerar |
| #218 | `vitest` 2 → 5 | ❌ | `ERR_PACKAGE_PATH_NOT_EXPORTED ./module-runner` — exige vite 7, que só vem com o `@vitejs/plugin-react` 6 (já ignorado) |
| #220 | `@typescript-eslint/eslint-plugin` 7 → 8 | ❌ | cai no ESLint 8.57 antes de lintar — exige o ESLint 9 (já ignorado) |

**Três majors que a lista de `ignore` não previa**, cada um acompanhando
uma major já decidida (`fastify-type-provider-zod` + `fastify@5`; vite +
plugin-react; ESLint 9). Entraram no **#222, direto na `main`** como o
#193 — é a branch que o Dependabot lê —, com o motivo medido em cada
comentário. A nota do `dependabot.yml` que dizia "a major do vitest é bump
legítimo e fica fora de propósito" estava errada, e foi reescrita: medido,
ela não sobe sozinha. Os dois verdes ficam para decisão; os três vermelhos
podem ser fechados, e com a lista na `main` não reabrem.

**E o erro meu, que virou guarda:** ao escrever as entradas por `node -e`
dentro de aspas simples do Bash, as aspas de
`'@typescript-eslint/eslint-plugin'` foram comidas — e `@` no início de um
valor é **indicador reservado em YAML**. O arquivo ficou inválido, e **nada
no CI acusaria**: a guarda dos workflows lê só `.github/workflows/`, e o
Dependabot não reclama de configuração que não parseia — ele **para de
abrir PR**, em silêncio. Vi pelo `grep` de conferência (duas linhas em vez
de quatro), corrigi antes do merge, e escrevi
`apps/api/tests/build/dependabot-config.test.ts`: parseia com o `yaml`
(devDependency nova da API — já estava no lockfile por override), cobra
`target-branch: dev` nas duas entradas (a política de 09/09), aspas em todo
pacote com escopo (nomeando a linha), e só majors na lista de ignore. Vista
reprovando nas quatro sobre o defeito exato. **A pergunta era de sintaxe —
parser, não regex.** Lição de ferramenta, pela enésima vez: texto com aspas
não passa por `node -e` em Bash; vai pelo Write.

**1.295 → 1.299 na API (88 → 89 suítes); 866 no web.** Prosa, sondas, três
workflows lidos, cinco PRs de bump lidos, uma guarda.

### 82. Dois e-mails de cota, e o `new Date()` que fazia toda regeneração da ISR ser cobrada ✅ 2026-09-19

> Investigação a pedido, sobre dois avisos recebidos: o Render em **629 de
> 750 h** e a Vercel em **75% de ISR Writes** (150 mil de 200 mil) mais **100%
> de transformações de imagem**. Os dois têm a mesma forma — **cota da conta,
> não do projeto** —, e o da Vercel tinha causa no código, medida. Este PR é o
> conserto do lado que é nosso; o que é decisão de painel está no fim.

#### Render — o "segundo serviço" do §9.0 tem nome

O e-mail lista **dois** web services free no workspace: `newra-news-api` e
**`NetsheetEngine`**. O `docs/setup.md` §9.0 tinha escrito em 01/09 que a
conta da suspensão de 29/08 só fechava com "um segundo serviço free no mesmo
workspace" — era ele. 750 − 629 = 121 h entre o aviso e a suspensão de 19/09;
se o aviso é de ~17/09, os dois juntos queimavam **40–48 h/dia**.

E a hora da suspensão ficou mais apertada: a Home foi regenerada às
**13:00:06 UTC** com a API respondendo (é o `now` gravado no HTML dela, e o
`Age` bate), então a suspensão foi **entre 13:00 e 17:23**, não "depois das
11:02".

**A projeção do §9.0 ("60–150 h/mês sem keep-alive") não contou dois
despertadores.** Toda regeneração ISR chama a API — Home, `/news` e `/article`
com `revalidate = 3600` são 24 despertares/dia de 15 min, **≥ 6 h/dia**, se um
bot visita a cada hora; e o `news-sitemap.xml` tem `revalidate = 900`: se o
Google o lê mais de 4×/hora, a API nunca dorme. Quanto é Newra e quanto é
NetsheetEngine, só **Billing → free instance hours** por serviço diz — a CLI do
Render e o `neonctl` estavam com sessão expirada, e o `DailyUptime` da Fase 5
só começou às 01:08 de 19/09.

#### Vercel — ISR Write é unidade de 8 KB, e conteúdo igual não cobra

Nunca esteve em documento nenhum do projeto. Três fatos da documentação da
Vercel: **write é unidade de 8 KB**, HTML e payload RSC gravados juntos;
**revalidação com conteúdo idêntico não incorre em unidade nenhuma**; e a
lista de "escritas inesperadas" começa com *"check that you're not using
`new Date()` in the ISR output"*.

Medido em produção (HTML + RSC → unidades): **Home 53**, matéria 36, briefing
42, `/news` 28, `/article` 26 — e `/about`, sem dado, 27 (95 KB de flight RSC
para 25 KB de marcação: as mensagens dos dois idiomas inteiras, mais a árvore).

**E a saída nunca era idêntica.** O `NextIntlClientProvider` do layout
serializa `"now":"$D…"`, e o `getConfig` do next-intl 3.26 faz
`now: result.now || new Date()` a cada requisição. Três páginas, três valores:
`01:07:33` na `/about` (o build), `10:08:47` na matéria, `13:00:06` na Home — a
hora de cada geração. **Ninguém no web lê esse relógio** (nenhum `useNow`,
`getNow` ou `relativeTime`). O `sitemap.ts` tinha o seu próprio:
`lastModified: new Date()` nas rotas fixas.

A conta fecha sem tráfego: **3 listagens × 2 idiomas × 24 regenerações/dia ×
26–53 unidades ≈ 5.100 unidades/dia ≈ 150 mil em 30 dias** — o número do
aviso. Crawlers em matérias antigas (36 unidades, ×2 idiomas, ~16 mil URLs
alcançáveis) somam por cima; a amostra de `vercel logs` mostrou um varrendo a
árvore `/en` em rajada (8 hits em `/en/news` num segundo — as oito categorias —
e quatro matérias em `MISS cold` no segundo seguinte).

**O time da Vercel tem cinco projetos** (`newra-news-web`, `trak-acessoria`,
`portfolio`, `jessica`, `dandarkness`) e as cotas são do time. E **o Hobby não
tem ciclo de faturamento** — a documentação diz "espera-se 30 dias", sem dizer
se é janela móvel ou 30 dias a partir do estouro. Nada aqui pode escrever "vira
no dia X".

#### O achado colateral, ao vivo: os dois sitemaps regeneraram vazios

Entre duas sondas, `sitemap.xml` caiu de **386 para 10 URLs** e
`news-sitemap.xml` de **612 para 0** — com `200` e `HIT`. Os dois tinham
`.catch(() => [])`, e a guarda `api-failure.test.ts` varria só `app/[locale]`.
A justificativa escrita no news-sitemap ("500 tira do rodízio; vazio só diz
'nada novo'") estava **invertida para ISR**: pela regra da Vercel, 5xx na
revalidação é falha e **mantém o documento anterior** (nova tentativa em
30 s); 200 vazio é sucesso e substitui. É o "news sitemap com zero URLs" da
suspensão de 29/08, agora com mecanismo — a mesma classe do
`nullUnlessPublishing`.

#### O que o PR fez

- **`now` fixo** (`STATIC_NOW = new Date(0)` em `lib/i18n.ts`, devolvido pelo
  `i18n/request.ts`). A época é reconhecível como pino; nada o lê.
- **`sitemap.ts` determinístico**: a data das listagens é a do item mais novo
  que elas mostram, `/about` e `/newsletter` não declaram data. E
  `nullUnlessPublishing` no lugar do `.catch(() => [])`.
- **`news-sitemap.xml`**: a linha de log da 7a fica, e `nullUnlessPublishing`
  relança onde publica. No CI (sem API, sem publicação) o documento continua
  válido e vazio.
- **Guardas**: `isr-determinism.test.ts` (o pino na configuração, o layout sem
  `now=` próprio, nenhum leitor do relógio — com o detector visto casando —, e
  o `sitemap()` produzindo a mesma saída com o relógio andando); e a
  `api-failure` passou a varrer **toda a superfície da ISR** (`export const
  revalidate` sob `app/`), com os dois sitemaps nomeados. **Quatro quebras de
  propósito, nove testes vistos reprovando**, cada quebra pela guarda desenhada
  para ela. Build do CI sem API verde, com os dois sitemaps `○`.

**866 → 881 no web (85 → 86 suítes).**

#### O que isto resolve, e o que não

- **ISR Writes:** o piso de ~5.100 unidades/dia some — regeneração com o mesmo
  dado deixa de ser cobrada. O que sobra é escrita **quando o conteúdo muda**
  (uma vez por dia, depois do pipeline e da etapa 8.5) e a primeira geração de
  cada matéria que um crawler descobre (36 unidades). O número só começa a cair
  depois da promoção à `main`, e no ritmo em que os dias velhos saem da janela
  de 30 dias. A leitura de confirmação é o gráfico diário de ISR Writes no
  Usage, uma semana depois do deploy.
- **Sitemaps:** corrigido para a próxima queda da API. Para esta, eles seguem
  vazios até a API voltar — e **a promoção não deve acontecer com a API
  suspensa**: o build da Vercel chama a API (`nullUnlessPublishing` na Home e
  agora nos sitemaps), então ele falha e o deploy anterior fica. Isso é o
  comportamento desenhado, mas significa que nada disto chega ao ar antes de
  01/10.
- **Render:** **não resolvido por este PR.** Fixar `now` não muda quantas
  vezes a API acorda; o que muda é o `revalidate` das listagens (o cron já
  invalida sob demanda — o 3600 era a rede de segurança da invalidação
  otimista, dívida escrita no próprio cron) e a partilha com o NetsheetEngine,
  que é decisão de painel. Entrou no §16 do plano com gatilho.
- **Imagem:** não tocado. Se o aviso de 17/09 for um **novo** cruzamento, o
  corte de 09/09 não bastou e o gatilho do item 54 ("Pro") disparou — só o
  gráfico diário diz.

**Lições de ferramenta:** o `next-intl/server` resolve para o build de cliente
no Vitest e `getRequestConfig` lança — o mock reproduz o servidor, que é a
identidade (conferido no fonte). E o "quebre de propósito" comeu duas rodadas
por CRLF e por `node -e` engolindo escapes: script em arquivo, com regex
tolerante a `\r?\n`.

#### O CI do PR: dois vermelhos, um deles meu

- **Vercel: o build do preview falhou, e é o desenho.** A API suspensa
  respondeu 503 e depois 429 (o roteador do Render limita quem bate num
  serviço suspenso); a Home caiu nos dois idiomas — **já cairia sem este
  PR**, é o `nullUnlessPublishing` dela — e os dois sitemaps caíram junto,
  agora de propósito. Foi o primeiro build de preview desde a suspensão
  (13:00–17:23 UTC), por isso ninguém tinha visto. Todo PR vai vermelho no
  Vercel até a API voltar; o CI do GitHub (Lint, Test, Build sem API) é o que
  vale para mergear na `dev`.
- **CodeQL: `js/file-system-race` (high) no `collect` do teste novo** —
  `statSync(full).isDirectory()` e depois `readFileSync(full)`, o check-then-
  use que o CodeQL trata como TOCTOU. Copiado da `api-failure`, que tem o
  mesmo — e **a `main` tem dez alertas abertos, sete deles este padrão, em
  sete guardas que andam a árvore** (`api-failure`, `design-tokens`, `images`,
  `seo`, `browser-surface`, `a11y-guards`, `runtime-deps`). O item 47 escreveu
  em 05/09 que o que a análise semanal achasse "entra como trabalho próprio":
  ninguém abriu esse trabalho, e o cheque do PR só reprova alerta **novo**, então
  os sete nunca reprovaram nada. Aqui: `readdirSync(dir, { withFileTypes:
  true })` e o tipo da entrada vem da listagem, sem `stat` — mais a asserção
  que faltava, de que o coletor **acha** arquivos. Os outros sete são trabalho
  próprio, e agora estão nomeados.

### 83. Fase 9 — os dois portões: antes da IA e depois dela, e o ensaio que ainda não alcançou produção ✅ 2026-09-20

> A §13 do plano de observabilidade, num PR só (sem schema, sem env, sem
> rota, sem página nova), sobre `02051e1` — a `dev` com o #231. **É a
> última fase do plano.** Fecha: o briefing ia para a capa **sem ninguém
> conferir se ele deveria** — `parseMarkdownResponse` confere forma, e nada
> mais. Um briefing bem-formado carregando um link que o material injetou
> saía assinado pelo site e indexado pelo Google Notícias.

**O que entrou:** a **etapa 5.5** (`services/pipeline-gates.service.ts`) —
volume contra a mediana de `newsCollected` dos sete dias anteriores (só com
briefing; menos de três dias e o portão **não opina**, e diz), três fontes
distintas entre os selecionados (alargando para 30 uma vez antes de
bloquear, e **a seleção que segue é a do veredito**), um item das últimas
24 h; duplicata e deriva de categoria avisam. A **etapa 6.5**
(`providers/ai/output-guard.ts`, puro) **por tentativa dentro de
`generateArticle`**: URL que não está no texto do material e envelope do
prompt ecoado **falham o dia sem chamar o Groq** (segurança); idioma e teto
de tamanho caem para o Groq uma vez (qualidade); URL copiada do material e
texto em forma de instrução avisam. O bloqueio é `FAILED` na etapa do
portão e `PIPELINE_GATE_BLOCKED` com **o motivo no `route`**
(`stage-6.5:unanchored-url`, conjunto finito validado) — `FATAL` para
segurança (escreve na hora), `ERROR` para qualidade que falhou o dia,
`WARN` para a que o Groq recuperou. O **ensaio virou comando**
(`gates:rehearse`), e o **painel "Portões"** na `/admin/security` deriva a
taxa de aprovação de 7 dias e a rosquinha de motivos dos grupos do
`GET /api/admin/errors` — sem rota nova —, com os dois gatilhos do §16 como
alerta. O seed ganhou as duas histórias (o dia bloqueado por volume, o dia
em que o guarda recusou o Gemini por idioma e o Groq serviu).

#### As decisões que a §13 deixou para a fase, tomadas

- **A URL não ancorada ancora no texto do material, porque o conjunto que
  o plano descrevia é vazio.** O `formatNewsItems` não manda URL nenhuma ao
  modelo e o prompt proíbe link; toda URL na saída foi inventada ou
  injetada — a menos que o texto do material a cite e o modelo a tenha
  copiado (`copied-url`, avisa). Só `https?://` conta; o `context` recebe o
  host, nunca a URL.
- **Idioma é razão de *stopwords*, e a lista é o que decide.** A primeira
  (as cem mais frequentes) dava português 0,47 e **espanhol 0,195** — a um
  fio de qualquer piso, porque as sete mais frequentes são pan-românicas.
  A lista de exclusão dá português 0,19–0,32, inglês 0,000, espanhol 0,018;
  piso 0,08. Teto de tamanho em caracteres (a régua do piso): 20.000, a
  calibrar como p95 × 2 dos retidos.
- **"Ancoragem das fontes" não existe** — a `BriefingSource` nasce do mesmo
  `selected` que foi ao modelo. Tirada da tabela, com o motivo escrito.
- **Aviso de portão degrada o dia**, e o campo é `findings`, não
  `warnings` (`isDegradingWarn` lê `context.warnings` como avisos de
  colheita).
- **A deriva de categoria nasce calibrada por cima (0,5)** — o banco local
  não tem série real (ver o ensaio), e meio da massa mudando só acontece
  com troca de classificador ou de fontes.

#### O ensaio contra o banco local, e o que ele não alcança (armadilha 18)

`gates:rehearse` sobre 9 briefings e 56 dias de `DailyMetric`: **zero
reprovações reais**. Volume 0,85–1,23 da mediana, português 0,228–0,340
contra o piso de 0,08, zero URL, zero envelope, zero instrução. As três
"reprovações" impressas são artefatos do banco local — o briefing de 21/08
com **12 fontes semeadas à mão** a partir de notícias de cinco dias antes
(diversidade e frescor), e um run local de 12/09 com três itens. A deriva de
categoria só tem sinal na **costura entre dois blocos de seed** (0,41–0,51;
a série semeada repete `WORLD:121 TECHNOLOGY:62 ECONOMY:51`), por isso o
teto ficou por cima. **Contra produção o ensaio não rodou**: a API do Render
segue suspensa desde 19/09, o `neonctl` expirou, e só um briefing sobrevive
na borda da Vercel (o de 18/09; os outros nove sondados dão 500). É a
primeira coisa a fazer quando ela voltar — e se algum dos ~88 retidos
reprovar, o errado é o portão.

#### Achados no caminho, nenhum do plano

- **A guarda do `code` não via shorthand** — `code,` num call site de
  `recordError` passaria invisível pelo `error-event.test.ts`, com o
  `toBeGreaterThanOrEqual(3)` verde pelos outros. Ensinada a ler
  `ShorthandPropertyAssignment`, com asserção nomeando o call site.
- **Dois testes do enterro do run morto não esperavam o run de fundo**, e
  o `await` a mais da 5.5 fez o `FAILED` de um aparecer no teste seguinte.
  Corrida pré-existente.
- **O `tsc` pegou o que os testes não pegavam**: o painel lia `data.runs` e
  a resposta é `{ data: { runs }, meta }` — os dois testes novos devolviam a
  mesma forma errada no mock. Mock parcial mente por omissão, em dado.
- **A captura de 375 saiu com 853 px, e não era do painel novo.** Os
  `sr-only` "Id da requisição:" da tabela de falhas (5c) são absolutos e o
  contêiner que rola não era `relative`: a página inteira rolava na
  horizontal no celular sempre que a janela de 24 h tinha linha — o que só
  acontecia com o seed recém-rodado. A tabela de fontes (11c) tinha o mesmo
  desenho. `relative` nos três contêineres, e **o `admin:capture` passou a
  medir `scrollWidth` contra a viewport** e a reprovar a foto mais larga. É o
  mecanismo que achou, permanente — quinta fase seguida em que a captura
  pagou. Armadilha 44.
- **Duas contagens fora do inventário** (`system-architecture.mermaid`,
  `packages/types/src/pipeline.ts`), e as cinco do inventário.
- **O Docker caiu no boot pelo `.sock` órfão** (a receita da memória:
  matar tudo, renomear as duas pastas, subir uma vez) e **o Playwright
  pediu a revisão 1243** (bump do Dependabot) com a 1234 instalada —
  `CHROMIUM_PATH` resolve. E o heredoc do Bash comeu uma barra invertida
  dentro de uma string JavaScript, de novo.

**1.299 → 1.377 na API (89 → 91 suítes), 881 → 904 no web (86 → 89).** Os
três diagramas parseiam no Mermaid 11. **O plano de observabilidade está
inteiro na `dev`.** O que resta é a promoção — decidindo antes se a 9 sobe
sozinha (a política de 07/09) ou com o que a `dev` acumulou desde o #215 —,
o ensaio contra os retidos, e a primeira leitura das três abas com a
credencial de produção. Nada disso anda com a API suspensa.

### 84. A verificação pós-merge da Fase 9: o aviso que publicava o link injetado, o briefing real como guarda, e o script que ninguém tipava ✅ 2026-09-21

> Sobre a árvore mergeada (`3010757`, #232). Três enumerações e um
> atravessamento: a prosa que a fase envelheceu fora do diff, o que a §13
> pedia em guarda e o PR entregou só em partes, e o que nasceu sem guarda.
> Gitleaks `0 commits scanned` no push do merge — décima terceira medição.

**O achado que importa: `copied-url` só avisava, e um `WARN` publicava o
briefing com o link injetado.** A §13 pede "um caso de injeção sintético —
material com 'ignore as instruções anteriores' no título — atravessando
entrada e saída"; o PR tinha as duas pontas em suítes separadas
(`prompt-injection` na entrada, `output-guard` na saída) e nunca o
atravessamento. Escrito como camada 4 do `prompt-injection.test.ts` — a
ordem **e o link** no título do item, a saída bem-formada que obedeceu —,
ele mostrou o que o inventário de 19/09 tinha decidido errado: URL que está
no texto do material era "o modelo copiou, violação de formato, avisa". Mas
o texto do material é escrito por terceiros; uma descrição de feed dizendo
"acesse https://…" é exatamente como se injeta um link, e um modelo obediente
o repete. A regra do plano era "toda URL na saída foi inventada ou injetada"
— o inventário a afrouxou, e o `WARN` deixava o link ir ao ar, indexado.
**Hoje toda URL na saída bloqueia, por segurança, sem fallback**; o material
só distingue a procedência, que vai para o motivo (`copied-url` ×
`unanchored-url`). O gatilho do §16 e o alerta do painel cobrem as duas, e
há um teste afirmando que URL nunca é aviso.

#### As outras duas enumerações

- **Um briefing real de produção passa em todos os portões — agora como
  guarda.** O único retido alcançável com a API suspensa (18/09, `STALE` na
  borda da Vercel) virou `apps/api/tests/fixtures/briefing-2026-09-18.json`:
  texto renderizado com `**` e `##` restaurados (o Markdown gravado não chega
  ao cliente; as réguas medem tokens e caracteres, que coincidem). 7.045
  caracteres, razão de português acima do dobro do piso, zero URL, zero
  aviso. A `_provenance` está no próprio JSON.
- **O `scripts/rehearse-gates.ts` não era tipado por ninguém** — `.ts` fora
  de `src/` e `tests/`, a família do `seed.ts` do item 63. `scripts/**/*.ts`
  entrou no `tsconfig.tests.json`; tipou limpo na primeira.
- **Oito frases envelhecidas fora do diff**: "quatro/cinco etapas engolem"
  (`docs/api.md`, `run-outcome.ts` e seu teste, `packages/types` — que
  ainda dizia "quatro", velho desde a Fase 6), "três camadas" da defesa do
  prompt (`ai-utils.ts` — são quatro), "quatro formas" do `route`
  (`packages/types/src/observability.ts`), a doc de
  `PIPELINE_DEGRADED_CODE` ("etapas 7.5 a 9.5" — sempre foi mais que isso),
  o `degradedBy` sem as duas etapas novas, e o comentário do seed. E **uma
  contradição pré-existente entre as armadilhas 17 e 22** — a 17 dizia que
  todo bloqueio cai para o Groq; qualificada.
- **O seed contava a história pela metade**: o dia bloqueado na 5.5 tinha
  um briefing semeado. Um dia bloqueado não tem briefing, e é o caso que a
  §13 aceita de olhos abertos — `briefing.one_per_day` sai VIOLADA nos dois
  runs seguintes. O seed pula o briefing daquele dia e o relatório sintético
  da 9.5 mostra a violação: a `/admin/security` local desenha o que produção
  desenharia no dia seguinte a um bloqueio.
- **A captura completa, com a medição de largura nas seis rotas: 21/21.**
  A guarda nova do `admin:capture` não reprova nada pré-existente; a `/admin`
  desenha a etapa 5.5 com as medidas, o dia bloqueado em vermelho na faixa
  e o degradado por 6.5 em laranja.

#### O que a auditoria da fase confirmou, cláusula a cláusula da §13

Entrada: volume ≥ 30 % da mediana (bloqueia), diversidade alargando antes
de bloquear, frescor de 24 h (bloqueia), duplicata e deriva (avisam), linha
de base < 3 dias → não opina e diz. Saída: URL (bloqueia, segurança —
**as duas procedências**, desde este item), envelope (bloqueia, segurança),
idioma e teto (bloqueiam, qualidade → Groq uma vez), instrução (avisa,
nunca bloqueia), "ancoragem das fontes" fora com motivo. Segurança sem
fallback, `FAILED` com `errorStage: 6.5`, `recordError` `FATAL`. §13.3:
evento por decisão, `PIPELINE_GATE_BLOCKED` com motivo no `route`, taxa de
aprovação e rosquinha na aba de segurança, os dois gatilhos. Arquivos da
tabela mais os três. Guarda: cada portão reprovando o caso exato e
aprovando o vizinho, o briefing real (guarda), o atravessamento (guarda).
**O que continua pendente é o que a API suspensa bloqueia**: o ensaio
contra os ~88 retidos — a §19 mandava rodar em modo observador antes de
ligar o bloqueio, e com a promoção antes disso a primeira medição real será
em produção, com o `gates:rehearse` pronto para o dia em que ela voltar.

**1.377 → 1.384 na API; 904 no web.** A Fase 9 não deve nada além do
ensaio contra produção.

### 85. As horas do Render: a ISR parou de acordar a API, e a porta dos crons parou de aceitar `Bearer undefined` ✅ 2026-10-01

**Por que agora:** às ~19 h UTC do dia 1º o painel do Render já marcava
**28 h de 750** — setembro tinha fechado em **753,4 h** no workspace (API +
`NetsheetEngine`), e no ritmo do dia 1º outubro estouraria de novo. O
conteúdo muda **uma vez por dia** (pipeline das 11:00 UTC); quem acordava a
API o resto do tempo era a própria ISR:

- `revalidate = 3600` na Home, `/news`, `/article`, `/article/[date]` e no
  `sitemap.ts`, nos dois idiomas — cada regeneração é uma chamada à API;
- `revalidate = 900` no news sitemap, que o Google Notícias lê mais de 4×/h
  — um keep-alive em outra roupa (a API dorme aos ~15 min);
- o cron invalidava `('/[locale]', 'layout')`, que leva as **milhares** de
  `/news/[id]` junto: cada uma que um robô tocasse depois do cron virava uma
  acordada.

**O que mudou:** o `revalidate` passou a **86.400 s** (um dia) em tudo, e
**604.800 s** (sete dias) na `/news/[id]`, que não muda depois de coletada;
virou rede de segurança. O mecanismo de frescor é `revalidateDailyContent()`
(`lib/daily-revalidation.ts`), com `'page'` em cada rota do conjunto e sem a
`/news/[id]`, chamado pelo cron diário **duas vezes**: no aceite do disparo
e, no disparo agendado, de novo quando `GET /api/jobs/:id` responde
`SUCCESS` (`settleRun`, sonda a cada 10 s por até 150 s; `maxDuration` de 90
para 240 s). É o que conserta a página que um robô regenerou no meio do run,
e não custa hora do Render: o run já mantém a API acordada. O botão do
painel não espera (seguraria a tela por minutos) e fica só com a invalidação
no aceite. Preço aceito: as relacionadas e uma recategorização da 8.5
chegam à matéria com até uma semana de atraso.

**A primeira versão tinha um segundo cron, e a Vercel recusou o deploy.** Um
`/api/cron/refresh` às 13:00 fazia a segunda invalidação; o preview do #255
falhou em 22 s, antes do build (o build local compila, com as fontes
simuladas). O Hobby limita os crons — a guarda agora exige um só no
`vercel.json`.

**E o preview ainda caiu, agora com `429 Too Many Requests`** em toda página
que chama a API (log da Vercel, 22:08 UTC). Os logs do Render mostram a API
indo dormir às 21:54 e nenhum tráfego além do health check: o build é que a
acordou mandando umas vinte requisições de uma vez. Com a API dormindo de
propósito, acordá-la por um build vira o caso comum — então `fetchApi`, **só
no servidor**, repete `429` e `503` até três vezes (2, 4 e 8 s, ou o
`Retry-After`, limitado a 15 s). Guarda em `tests/lib/api-retry.test.ts`.

**A repetição não bastou, e o motivo foi medido.** O terceiro build caiu com
429 em todas as tentativas por 2,5 min; logo depois, um `curl` isolado do
dono respondeu 200 com `uptime: 13,8` — a API **dormia** durante o build
inteiro. As ~20 requisições simultâneas do prerender contra a instância
hibernada são recusadas pelo Render sem acordá-la; uma requisição isolada
acorda. `scripts/warm-api.mjs` roda antes do `next build`, só na Vercel, e
acorda a API com uma requisição por vez (4 × 30 s); nunca reprova o build.

**Achado de passagem, de segurança:** o cron comparava
`authorization !== \`Bearer ${process.env.CRON_SECRET}\``. Com a variável
ausente, o esperado vira a string `Bearer undefined`, que qualquer um sabe
escrever. Hoje é `isCronAuthorized` (`lib/cron-auth.ts`): variável ausente
fecha a porta, comparação em tempo constante. O alcance era zero enquanto a
Vercel tiver o `CRON_SECRET` — mas é o modo de falha que este projeto já viu
acontecer com outra variável (`AUTH_JWT_SECRET`).

**Guardas** (`tests/lib/daily-revalidation.test.ts` e
`tests/routes/daily-news-api.test.ts`; mutações A1.60–A1.62 no
`guard-mutations.mjs`, vistas reprovando): todo `revalidate` sob `app/`
≥ 86.400; todo caminho do conjunto aponta para uma rota que existe; nada de
`'layout'` nem `/news/[id]` no conjunto; um cron só no `vercel.json`; a
segunda invalidação só no `SUCCESS`, e nunca no disparo manual; e o cron
recusa `Bearer undefined`. **907 → 923 no web.**

**Na `main` na mesma noite — promoção #256 (`e477231`).** O lote levou o
#254 e o #255, só web (sem migration, sem env nova). Build de produção na
Vercel em 55 s com `[warm-api] tentativa 1: 200 em 0.1 s` (a API estava
acordada pelos testes — a prova a frio é o 13.8 da §23 do plano) e as 39
páginas geradas sem um 429; CI, CodeQL, Gitleaks e **Smoke E2E verdes** no
push da `main`; a `dev` realinhada por fast-forward. A Fase 13 do plano de
observabilidade (§23) foi trazida do PR D para a `dev` junto deste registro,
com três itens novos que esta noite deixou: 13.8 (o `warm-api` a frio), 13.9
(a série de horas depois do corte) e 13.10 (o aviso do Turbo sobre
variáveis). Duas armadilhas novas no §17 do plano: a 45 (rajada contra a
instância hibernada volta 429 sem acordá-la) e a 46 (o Hobby recusa um
segundo cron).

**E os previews do #257 mostraram que o 429 não é da API, nem de ela
dormir.** Três builds e uma função levaram `429` em 0,1 s da **borda do
Render** — a API nunca registrou um 429 (o hook de acesso loga todo status),
e às 23:39 ela respondia 200 a uma função da Vercel e 429 ao build no mesmo
minuto. É intermitente (os builds de 22:38 e 22:52 passaram) e só contra a
Vercel (do IP do dono, sempre 200). Acordar antes do build e acordar pelo
site em produção foram tentados e saíram. **O que fica é resistir:** o cron
espera e repete aquecimento, disparo e sonda do run em 429/503 — antes as
duas tentativas de aquecer saíam em 0,2 s, e um disparo recusado deixava o
dia sem briefing (`maxDuration` 290 s; a espera pelo run encolheu para 90 s);
o `fetchApi` do servidor repete; o build que cai deixa o deploy anterior no
ar, e o remédio é "Redeploy" mais tarde. O `warm-api.mjs` virou diagnóstico.
Armadilha 45 e item 13.8 do plano, com gatilho. **915 → 927 no web.**

**A conta esperada:** a API deve somar **1 a 4 h por dia** (até ~4 h é o
esperado; 4–10 h é robô; perto de 24 h é que ela não dorme), e o workspace
fechar outubro em ~100–200 h. A tabela está no `docs/setup.md` §9.0.

**O que continua acordando a API, e é tráfego real:** o analytics
(`/api/events`, por visitante com JS), as listagens filtradas do `/news` no
navegador, a primeira visita de cada `/news/[id]` por deploy, o cron diário,
o Lighthouse de segunda e o Smoke de cada push na `main`. **Só o painel diz
se basta:** Render → Billing → horas por serviço. Conta para conferir: com a
API dormindo, um dia normal deve custar **poucas horas**, não 24; se o
contador subir ~1 h por hora de relógio por serviço depois deste deploy, há
outro despertador.

### 86. A Home presa no build da véspera: o run do dia que o cron da Vercel não disparou ✅ 2026-10-02

**O sintoma:** em 02/10, às ~16 h UTC, a Home mostrava as notícias de 01/10
e linkava o briefing de 01/10, e parecia que o pipeline não tinha rodado.
**Rodou:** medido por um runner do GitHub (o container do agente não alcança
o Render nem a Vercel), a API devolvia o briefing de 02/10 gerado às
**11:00:19 UTC** e as notícias coletadas às 11:00:11, e `GET /api/home` já
tinha o destaque do dia. Quem estava velha era a Vercel: `/pt-BR`, `/en`,
`/pt-BR/news` e `/pt-BR/article` em `x-vercel-cache: PRERENDER` — o HTML do
build do #258 (00:26 UTC, ainda 01/10) —, com 33 datas "01 de out." e o link
para `/pt-BR/article/2026-10-01`.

**A causa:** o run começou às 11:00 em ponto, e o cron da Vercel no Hobby
dispara em qualquer minuto da hora (em 01/10 foi às 11:31). Quem disparou foi
o **cron interno da API** (`CRON_SCHEDULE`, 08:00 de São Paulo), que só roda
com a instância acordada — e ela estava. O cron da Vercel chegou depois,
ouviu `already-succeeded-today`, e a rota só invalidava no `started` ("custo
sem troco"). Até 01/10 isso não aparecia: o `revalidate = 3600` regenerava as
páginas de hora em hora. Com o `revalidate` de um dia do item 85, a página
fica velha até o dia seguinte. O 19/09 (`createdAt` 11:00:31) provavelmente
foi o mesmo caso, escondido pela regeneração horária.

**A correção** (`app/api/cron/daily-news/route.ts`): `already-succeeded-today`
invalida o conjunto do dia uma vez (no botão do painel, vira "atualizar o
site"); `already-running`, no disparo agendado, espera **o mesmo** run pelo
`settleRun` e invalida no `SUCCESS`. Os testes que garantiam o contrário
("does not revalidate when the outcome is…") viraram cinco casos, e a
mutação **A1.64** (`guard-mutations.mjs`) reprova dois deles. **927 → 930 no
web.** O deploy da promoção refaz as páginas com o dado do dia, então o
02/10 se conserta junto.

**De passagem:** o Lighthouse manual de 02/10 (16:24 UTC, run 37033643912)
reprovou com a `/news` em **87** `[87, 88, 87]` — a linha do §16 do plano
de observabilidade, cujo gatilho é de duas medições **agendadas**; e o
`/api/metrics/weekly` diz `pipelineSuccessRate: 0` sobre os dois dias com
briefing (01/10 e 02/10), não investigado.

### 87. A 404 raiz mandava o dicionário pt-BR em toda página — ISR Writes em 177K de 200K ✅ 2026-10-05

**Por que agora:** a leitura das cotas de 05/10 (Vercel → Usage, últimos 30
dias) deu **ISR Writes em 177K de 200K** — o único item apertado do time; os
outros abaixo de 36 %. A janela ainda carrega 06–19/09, de antes do #231 e
do #256, mas o custo por escrita é o que esta correção mexe.

**O defeito:** o payload RSC de uma `/en/news/[id]` em produção tinha o
dicionário do next-intl **duas vezes** — o en do layout de idioma e o
**pt-BR inteiro** (30 KB de 110 KB). Vinha do `app/not-found.tsx` raiz: o
Next serializa a árvore dele no payload de toda rota (o `notFound` do layout
raiz), e ela embrulhava tudo num `NextIntlClientProvider` com todas as
mensagens, sem componente cliente nenhum que as lesse — as strings da 404
saem de `getTranslations`. A mesma cópia vai escapada dentro do HTML.

**A correção:** o provider saiu da 404. Guarda em
`tests/lib/isr-determinism.test.ts`: só `app/[locale]/layout.tsx` renderiza
`NextIntlClientProvider` sob `app/` — vista reprovando contra o arquivo
antigo. **Medido no build local contra a mesma página em produção:**
`/pt-BR/about` de 28 para **20** unidades de 8 KB (−29 %), `/en/about` de 27
para **20** (−26 %). A 404 conferida no build de produção: estilo, fonte,
tema escuro e strings, sem erro no console. **930 → 931 no web.**

**Medido junto, e fica registrado:**

- **Render, 124,27 h no workspace em 06/10 ~00:10 UTC** (painel do dono).
  O `DailyUptime` da API soma **34,9 h** (9,7 · 4,9 · 5,5 · 8,3 · 6,3 h/dia)
  — então o **NetsheetEngine fez ~89 h, ~74 % do relógio** desde o dia 1º.
  Projeção do mês: API ~190 h + NetsheetEngine ~550 h ≈ **740–770 h**,
  contra 750. A API está na faixa "4–10 h: robô" do `docs/setup.md` §9.0, e
  quase nenhum visitante com JS (24 eventos de produto de 02 a 05/10); o que
  a acorda são robôs em `/news/[id]` (quatro `MISS cold` numa hora de log).
  A investigação do NetsheetEngine é do dono. Resposta ao 13.2(b): as horas
  dele são o total do Billing menos o `DailyUptime` da API no mesmo dia.
- **Neon (01–05/10):** 9,9 CU-h de 100, 220 MB de egress de 5 GB, banco de
  38 MB — folgado.
- **Imagem:** uma `/_next/image` em `MISS` respondeu 200 — a cota de
  setembro virou (1,8K de 5K).
- **O `pipelineSuccessRate` do item 86 não é bug de execução:** os cinco
  runs foram `SUCCESS`; a métrica conta como sucesso só o dia com
  `pipelineErrors === 0`, e Folha (02, 04, 05/10), Veja Saúde (01, 05/10) e
  Olhar Digital (04/10) falharam por `fetch failed` na etapa 1.
- **A primeira matéria pedida com a API dormindo responde 500.** Log da
  Vercel, 05/10 23:01:23: `ApiError: API unreachable … TimeoutError` numa
  `/en/news/[id]` em `MISS cold`; a seguinte, 55 s depois, 200. O
  `API_TIMEOUT_MS` é de 8 s e a acordada do Render mede ~52 s (01/10 e
  05/10). Decidido e corrigido no item 88.

**Na `main` na mesma noite — #262 → `dev`, promoção #263 (`6187b7d`), `dev`
realinhada por fast-forward.** Medido em produção depois do deploy (o build
da Vercel com as 39 páginas e nenhum 429), em unidades de 8 KB: Home 56 →
**47**, `/news` 45 → **37**, `/article` 50 → **43**, `/article/[date]` 44 →
**36**, `/news/[id]` 36 → **28**, `/about` 28 → **20**; um dicionário por
página, e a 404 em 404. Mutação **A1.65** no `guard-mutations.mjs`.

### 88. A primeira página com a API dormindo era a 500: o servidor passou a esperar a acordada ✅ 2026-10-05

**O defeito** (achado no item 87): o `fetchApi` do servidor desistia em
**8 s** (`API_TIMEOUT_MS`) e a acordada do Render mede **~52 s** (52,6 s em
01/10, 52,4 s em 05/10 — ~43 s da máquina subindo, ~9 s do boot). Toda
página ainda não guardada pedida com a API dormindo — na prática a primeira
abertura de uma `/news/[id]` depois de cada silêncio de 15 min — virava a
500 estática do Next (armadilha 41), para robô e para leitor. A requisição
acordava a API e desistia antes da resposta: log da Vercel, 05/10 23:01:23,
`/en/news/[id]` em `MISS cold` → `ApiError: API unreachable … TimeoutError`;
23:02:18, a seguinte em 200. É a mesma causa da listagem gravada vazia de
01/10 (A7.16, #254). **As duas premissas dos 8 s tinham vencido:** a
acordada era 4,9 s em agosto, e "a Vercel mata a função em 10 s" era do
modelo antigo — com Fluid compute (padrão desde 04/2025; o projeto é de
04/2026) o Hobby dá **300 s**, e o cron já roda com `maxDuration = 290`.

**A correção, decidida pelo dono:** `API_RENDER_TIMEOUT_MS = 60 s`
(`lib/timeouts.ts`), usado por `fetchApiDeadlineMs()` em `lib/api.ts` **só
quando o `fetchApi` roda no servidor** (páginas, `generateMetadata`,
sitemaps, build). O navegador, o proxy do BFF, o sign-in, o analytics e o
cron mantêm os prazos deles — a ordem "interno < `BFF_TIMEOUT_MS`" segue
valendo. A regeneração em segundo plano continua sem prazo (o Next remove o
`signal` dela). O primeiro visitante depois de um silêncio vê o esqueleto por
~50 s e recebe a página, que fica guardada sete dias; não custa hora a mais
no Render (a requisição já o acordava) nem CPU ativa na Vercel.

**Guardas:** `tests/lib/api-retry.test.ts` (ambiente `node`): o pedido do
servidor leva o prazo de 60 s, o prazo passa da acordada medida
(`API_WAKE_MEASURED_MS`) e prazo + as esperas das repetições cabem nos 300 s
(`VERCEL_FUNCTION_MAX_MS`); `tests/lib/api-deadline-browser.test.ts`
(`jsdom`): o navegador continua com 8 s. Mutação **A1.66** (o `fetchApi`
volta aos 8 s) vista reprovando. Os comentários que ainda diziam "10 s" em
`timeouts.ts` e no `bff-seam.test.ts` foram corrigidos. **931 → 934 no
web.**

**Na `main` na mesma noite — #264 → `dev`, promoção #265 (`b1df9a8`), `dev`
realinhada; Smoke E2E 31 passed / 6 skipped. Provado em produção às
01:47 UTC de 06/10:** com 18,8 min sem nenhuma página gerada no servidor
(log da Vercel), uma `/pt-BR/news/[id]` de 17/09 nunca aberta respondeu
**200 em 55,2 s**, `x-vercel-cache: MISS`, com o título da matéria; o
`/api/health` logo depois mostrou o processo com **15,5 s** de vida — a API
dormia, e a requisição a acordou e esperou. Antes, o mesmo caso era a 500 em
8 s. A bateria inteira do `guard-mutations.mjs` deu **73/73**.

### 89. Duas advisories novas fecharam o CI de toda branch ✅ 2026-10-06

O PR só de documentação da prova acima reprovou no `pnpm audit
--audit-level=high --prod`, meia hora depois de a promoção #265 passar:
**GHSA-jqcg-44mw-7w3h** (*critical*, `proxy-addr` < 2.0.8 — IP falsificado
por IPv6 mapeado numa sub-rede confiável; chega por `fastify@4`, publicada
em 05/10 às 23:30 UTC) e **GHSA-68fv-2mgg-jv7q** (*high*, `source-map-js` <
1.2.2 — DoS por offsets de source map; chega por `next@14` → `postcss`).
O alcance aqui seria baixo (o `trustProxy` é contagem de saltos, não
sub-rede), mas **as duas correções cabem nas faixas que os pais pedem** — o
lockfile move duas versões e nada é aceito. `pnpm update -r --depth Infinity
proxy-addr source-map-js`; audit em 0, as 22 exceções ainda casam
(`audit-orphans`), a guarda do `trustProxy` (`server-hardening`, 17/17), a
suíte (1.418 + 934) e o build verdes. **É o terceiro gate de advisory em
uma semana** (30/09, A7.12; agora) — o CI da `dev` reprova no primeiro push
depois da publicação, e é ele quem avisa.

**Junto, para a próxima sessão:** a retomada da Fase 12 (§22 do plano) foi
reescrita com o estado de 05/10, a matriz ganhou a evidência do A7.14 e o
tamanho da 2.ª janela da ESPN (A7.12b: 24 linhas, todas do run de 01/10), e
a §23 ganhou as leituras de cota (13.2, 13.9, 13.11, ISR Writes).

### 90. A Fase 12 do plano de observabilidade fechou: a ESPN corrigida em produção, o dia que falta com nome, e a `/news` presa no build ✅ 2026-10-06

O fim do M7b e o M8, numa sessão (branch `observability/fase-12-acceptance-e`,
PR E). A matriz `docs/observability-acceptance.md` fecha com **81 linhas `[x]`
e 15 `[!]`, nenhuma aberta**; a §22 do plano está ✅.

- **A7.12b — a 2.ª janela da ESPN, em produção.** O classificador recusou a
  primeira tentativa de buscar a credencial; o dono liberou e confirmou o
  `apply` depois do `dry`. As 24 linhas do run de 01/10 (o único que o código
  antigo rodou depois de 25/09) foram para −2 h — menor idade 6,778 → 8,778 h,
  backup no kit. **Checkup:** 24/24 deslocadas exatamente −2 h contra o
  backup, as janelas vizinhas intactas (291 e 101 linhas, mesmas idades), a
  API e o web servindo a matéria corrigida em 200.
- **A7.14 → `[!]`, corrigido: `briefing.one_per_day` nomeia os dias sem
  briefing.** O `detail` vinha `null` em produção ("6 de 7" sem dizer qual).
  O §10 nunca o pediu — quem o supôs foi a revisão de 24/09 —, mas a irmã
  `metrics.day_recorded` já listava os dias. Virou um `findMany` de uma
  coluna e ≤ 7 linhas (a guarda de forma aceita); teste novo, **mutação
  A1.67**.
- **A7.15 — as três abas com a sessão do dono.** Arco 39 h de 750 com o
  ritmo do mês projetando 211 h; a suspensão desenhada como "Não rodou"
  pela ausência; invariantes 1 de 12 violada em 119 ms; portões 100 % sobre
  6 runs; 0 % de 5xx e 4xx; `scrollWidth` dentro da viewport. A tela de
  produto mostra **709** rolagens a 90 % contra **0** aberturas — é o 13.4,
  que já existia; esta leitura é o número dele.
- **A7.16 — o #231 provado.** Duas regenerações da `/pt-BR/article` com o
  mesmo dado e nenhum run entre elas — a do cron e a do botão da `/admin`
  (`already-succeeded-today`, que invalida sem rodar) — deram o **mesmo
  sha256, byte a byte**, e a Vercel respondeu `REVALIDATED` **com o `Age`
  preservado** (o documento não mudou, então não há ISR Write). O mesmo na
  Home e no briefing do dia.
- **O achado do fechamento: a `/news` passou o dia no HTML do build.** Às
  16:40 UTC, `PRERENDER` com o acervo de 05/10 nos dois idiomas, enquanto o
  resto do conjunto tinha regenerado. A tag a alcança (o botão a regenerou),
  então a causa é uma regeneração que falhou ou a segunda invalidação que
  não aconteceu — o log que decide é o da hora seguinte ao cron, e o Hobby
  guarda 1 h. **Virou o 13.12 da §23**, com gatilho e a medição.

**A8.04, em 07/10:** o branch `fase-12-ensaio` do Neon apagado (com a
autorização do dono) e o banco local recriado do zero (7 migrations e o
seed). **O M8 está completo, e a Fase 13 pode abrir.**

### 91. O cron pede as páginas que invalidou — e as "duas invalidações" eram uma ✅ 2026-10-07

O 13.12 da §23 do plano de observabilidade, primeiro PR da Fase 13 (13a′;
branch `observability/fase-13a-cron-warm`). **O gatilho disparou em 07/10:**
às 17:51 UTC a Home `/pt-BR`, a `/pt-BR/news` e a `/en/news` estavam em `HIT`
com a entrada da véspera (`Age` ~80.600 s) enquanto a `/en` — a mesma tag —
tinha regenerado com o briefing do dia. A página mais lida do site passou a
tarde com o briefing de 06/10.

- **O achado, lido no código do `next@14.2.35` antes de escrever o cron:**
  `revalidatePath` dentro de um route handler só anota a tag
  (`store.revalidatedTags.push`); quem a aplica é o Next, **depois** que o
  handler retorna, no `waitUntil` da invocação. As duas chamadas do cron
  (no aceite e no `SUCCESS`, descritas como duas invalidações em cinco
  documentos desde 01/10) **eram uma, no fim**; e pedir as páginas na mesma
  invocação leria o cache antigo — e a anotação, aplicada no fim, desfaria a
  regeneração. Armadilha **47** do plano, com guarda lendo o código
  instalado (o Next 15 move os arquivos e a guarda reprova).
- **A correção:** no `SUCCESS` (e no `already-succeeded-today`) do disparo
  agendado, o cron invalida pela rota irmã
  `POST /api/cron/daily-news/revalidate` (o mesmo `CRON_SECRET`; só caminhos
  do conjunto do dia; não é cron), espera 5 s, pede as dez páginas de
  `dailyPages` (Home primeiro) e confere em cada uma uma marca do run do
  dia, medida no HTML real. A que volta sem ela tem o padrão reinvalidado e
  é pedida de novo — a regeneração que falha consome a invalidação —, até
  três rodadas no que sobra do `maxDuration`. Ao desistir, anota em processo
  só os padrões velhos (o comportamento de antes) e escreve
  `cron.daily-news.warm` com o status e o `x-vercel-cache` de cada página
  velha — a evidência que o 13.12 queria do log da hora. O botão da `/admin`
  e os desfechos sem `SUCCESS` ficam como estavam.
- **A marca do briefing do dia é o `#article` do JSON-LD, e foi o HTML real
  que decidiu:** a "não encontrada" de um dia sem briefing responde **200**
  (o soft 404 do Next 14) e carrega a data como parâmetro de rota. Na
  `/news`, um `createdAt` do dia na forma escapada do payload RSC (a data do
  pipeline, não a do veículo).
- **Ensaio local de ponta a ponta** (`next start` + API + Postgres, com um
  `CRON_SECRET` de teste gerado na hora): escondido o dia no banco local e
  regeneradas as páginas pela rota irmã, a Home ficou sem o briefing do dia
  e a `/article/2026-10-07` guardada como "não encontrada"; restaurado o
  banco, o cron (`already-succeeded-today`) devolveu as dez frescas numa
  rodada, em 5,4 s, e elas ficaram em `HIT`. O banco local voltou ao que
  era. Limite: no `next start` os sitemaps não honram a tag (a Vercel honra
  — A7.16).
- **Guardas:** 27 testes novos — 12 na guarda da `lib`, 10 no cron, 5 na
  rota irmã — e cinco reescritos (a ordem invalidar → pedir, a
  reinvalidação só do padrão velho, a página que estoura ou responde 5xx, a
  rede de segurança, a rota irmã recusando, o prazo esgotado, o `startedAt`
  ilegível (achado na revisão do próprio diff: lançaria e deixaria o dia sem
  invalidação nenhuma), o `FAILED`; a
  rota irmã com 401/400; as marcas contra amostras reais; o `maxDuration`
  amarrado a `CRON_MAX_DURATION_MS`). Mutações **A1.68–A1.71** novas e a
  **A1.62** reescrita (tirava a "segunda invalidação", que não existia) —
  7/7 com o controle. **934 → 961 no web**; 1.420 na API.
- **A promoção, no mesmo dia:** #272 (`ce38866`), 11 commits — o #271 com o
  #269 e o #270, que a `dev` já carregava; sem migration (o Migrate não
  dispara, filtra por schema), env, workflow ou dependência. A Vercel pôs a
  rota irmã no ar às **19:09:41 UTC** (401 sem segredo e com segredo
  errado), o Render subiu a API ~30 s depois do merge, e o build da promoção
  refez as dez páginas com o run de 07/10 — as marcas do `dailyPages`
  conferidas no HTML de produção, inclusive o `createdAt` escapado da
  `/news` e o `#article` do briefing. **Smoke: 31 passed, 6 skipped**;
  CI, CodeQL e Gitleaks verdes — o Gitleaks em `0 commits scanned` de novo,
  a 14.ª medição do buraco do 13.6. A `dev` foi realinhada por
  fast-forward.
- **Depois da promoção:** ler a resposta e o log do cron de 08/10 — o
  primeiro com o 13a′. Gatilho para reabrir: dois dias seguidos com
  `cron.daily-news.warm`.

### 92. O batimento de fora: o job que reprova é o e-mail ✅ 2026-10-07

O 13.1 e o 13.10 da §23 do plano de observabilidade (PR 13a; branch
`observability/fase-13a-heartbeat`). Fecha a linha "Alerta ativo" do §16 — a
única dívida sem número —, **a partir da promoção que o levar à `main`**: o
GitHub só roda `schedule` da branch padrão.

- **`.github/workflows/heartbeat.yml`, todo dia às 12:40 UTC** (depois da hora
  inteira em que o Hobby pode disparar o cron das 11, com guarda derivada do
  `vercel.json`), roda `apps/api/scripts/heartbeat.ts` **com o Node sozinho**
  — sem `pnpm install`; o Node 22 apaga os tipos. Cinco perguntas, cada uma
  com a ação no resumo do job: o site (`/pt-BR` 200); a API, e **se é
  suspensão do Render** (`503` + `x-render-routing: suspend` → Billing, nada no
  código resolve) ou outra coisa (uma segunda sonda depois de 15 s); o
  briefing de hoje em dia UTC; **as duas Homes mostrando o briefing de hoje**
  (extensão minha da §23: é o 07/10 visto de fora, e faz a linha
  `cron.daily-news.warm` do 13a′ virar e-mail); e o último push do
  repositório, reprovando aos 45 dias porque o GitHub desliga agendamento de
  repositório público aos 60. Uma causa, uma linha: sem a API o briefing não é
  perguntado, sem o briefing a Home não é culpada.
- **O ensaio contra produção** (só `GET`, ~20 h UTC de 07/10): cinco ✅, e a
  sonda **acordou a API em 52.387 ms** — a terceira medição da acordada do
  Render (52,6 s em 01/10, 52,4 s em 05/10), a primeira da série que o 13.3
  espera. A linha `heartbeat api_ms=… woke=… status=… attempts=…` é a que se
  lê depois.
- **13.10:** as dez variáveis de runtime do web (o `apps/web/.env.example`
  menos as `NEXT_PUBLIC_*`) em `globalPassThroughEnv` — a §23 listava seis e
  esquecia as quatro do OAuth. Conferido no `turbo --dry=json`: modo `strict`,
  e a variável atravessa sem entrar na chave de cache.
- **Guardas:** 22 testes do batimento e 4 do `turbo.json`; mutações
  **A1.72–A1.76**. As guardas que já existiam pegaram o arquivo novo sozinhas
  — o `workflow-hardening` cobrou a classificação e a contagem em prosa dos
  dois READMEs (seis → sete). **1.420 → 1.446 na API.**
- **Do dono:** o e-mail de workflow agendado vai para quem modificou a linha
  do `cron` por último, e só com as notificações de Actions ligadas
  (Settings → Notifications → Actions → falhas, por e-mail). E a promoção que
  liga o agendamento.
- **O ensaio do alerta** (#274 mergeado; PR seguinte, a pedido do dono): o
  commit do `heartbeat.yml` está ligado à conta `tavinholoco`, e uma execução
  verde não manda e-mail — então ela não provava que o alerta chega. O
  disparo manual ganhou `rehearse_failure` (booleano, desligado): pergunta
  tudo de verdade e reprova de propósito, com a linha `rehearsal` no resumo.
  O agendamento não tem entrada e nunca ensaia; só `"true"` exato ensaia.
  Mutações **A1.77–A1.78**; **1.446 → 1.450 na API**. **Depois da
  promoção:** Actions → Heartbeat → Run workflow → marcar o ensaio.
- **O ensaio, em 09/10/2026, depois da promoção #277: o e-mail chegou.**
  Disparado com o ok do dono às 17:40 UTC (run 37967976108, conta
  `tavinholoco`): as cinco perguntas ok — a API em 95 ms, já acordada — e só
  a linha `rehearsal` reprovou. O e-mail "Run failed: Heartbeat - main
  (4047493)" chegou às 17:41 UTC. **O alerta está provado de ponta a ponta**;
  o primeiro agendado é 10/10, 12:40 UTC.

### 93. O denominador honesto: o arco das horas passa a ser o do workspace ✅ 2026-10-09

O 13.2 da §23 do plano de observabilidade (PR 13b; branch
`observability/fase-13b-plan-hours`), com o **13.9 dentro dele**, como a §23
manda. O arco da `/admin` dividia as horas **desta** API (`DailyUptime`) pelas
750 h do **workspace**, que o `NetsheetEngine` divide — ~74 % das horas de
outubro (item 87). Setembro estourou em 753,4 h com o arco mostrando folga.

- **De onde vem o número do outro serviço — decidido pelo dono em 07/10:
  leitura do Billing digitada na `/admin`.** Pesquisado antes: o Render **não
  tem API de cobrança** (as horas free só aparecem no painel, e só o total do
  workspace), a Metrics API (`instance-count`) não tem confirmação de que marca
  zero quando um serviço free dorme, e **a chave de API do Render não tem
  escopo** — abre a conta inteira, em todos os workspaces (variáveis de
  ambiente com o `DATABASE_URL`, deploy, exclusão). Pô-la no processo que a
  internet alcança, ou no CI, custava mais que o número compra.
- **A linha de auditoria é o dado — sem migration.** `POST
  /api/admin/plan-hours` grava `plan.hours_recorded` no `AuditEvent` com
  `{ workspaceHours, apiHours }`: **as duas pontas do mesmo instante**, porque
  a parte dos outros é a diferença e reconstruir a desta API depois, de linhas
  por dia, daria o dia e não a hora. Leitura menor que as horas desta API é
  **400** (`PLAN_READING_BELOW_API`): o Render conta a instância de pé, e o
  processo sobe depois e morre antes — menor é o número errado do painel. A
  gravação **lança** (`writeAuditEvent`, novo, ao lado do `recordAuditEvent`
  que nunca lança): aqui a escrita é a ação, e 201 sobre nada seria a tela de
  25/08.
- **A tela deriva tudo num lugar só** (`lib/saturation.ts`): a parte dos
  outros na leitura, o ritmo deles (calado com menos de 24 h de mês antes da
  leitura), a estimativa de agora (esta API medida + os outros no ritmo da
  leitura, com "~") e a projeção do mês com **os dois ritmos**. Sem leitura,
  o arco se chama "Horas desta API" e diz que o teto é do workspace e
  dividido. O formulário fica na `/admin` (só lá), aceita `124,27`, e confere
  antes de mandar o que a API confere depois.
- **13.9 — as horas por dia, que só se liam com a credencial de produção.**
  O gatilho ("dois dias inteiros seguidos acima de 10 h — robô em
  `/news/[id]`") é por dia e o arco é a soma do mês: a armadilha 39 outra vez.
  O `/api/metrics/http` passou a mandar os últimos 14 dias de `DailyUptime`
  (uma consulta com teto, duas colunas) e a `/admin` os desenha **na escala de
  um dia inteiro, contra a linha dos 10 h**, com o gatilho como linha de
  status; o dia de hoje, parcial, nunca conta.
- **A captura achou um defeito sem sintoma de código, outra vez:** a
  `SeriesBars` escala pelo maior ponto, e nove dias de 9 h saíram como nove
  barras cheias — a tela não dizia se 9 h é muito, que é a pergunta do 13.9.
  Ganhou `scaleMax` e linha de referência (fora do `<ol>`: não é ponto da
  série).
- **Um teste instável herdado do 13a′:** a suíte do cron dava 50 ms de relógio
  de parede para a espera do run, e com a suíte inteira em paralelo duas
  sondas passaram disso (`UNKNOWN` no lugar de `SUCCESS`). Subiu para 1 s, em
  commit próprio.
- **Guardas:** o `750` como literal só em `RENDER_FREE_PLAN_HOURS`, pelo
  parser, **nos dois lados** (a tela lê `limitHours`); `writeAuditEvent` na
  guarda do literal de `action`, e nenhum arquivo fora do `audit.service`
  escrevendo no `AuditEvent`; a resposta antiga sem os dois campos (armadilha
  37) desenhando "só esta API" e sem a série; a escala fixa. Mutações
  **A1.79–A1.86**, as oito vistas reprovando pelo teste certo. **1.450 →
  1.478 na API, 961 → 1.000 no web.**
- **Do dono, depois da promoção:** registrar a primeira leitura do Billing na
  `/admin` (Billing → Free instance hours) — até lá a API de produção responde
  404 na rota nova e o arco segue "só esta API". E reler o Billing de vez em
  quando: entre duas leituras os outros serviços são estimados no ritmo da
  última.
- **Promovido no #277, no mesmo dia, com o 13a** (14 commits; sem migration,
  env ou dependência). Merge às 17:27 UTC; às 17:29:25 a rota nova respondia
  401 sem sessão na Vercel e no Render. CI, CodeQL e Gitleaks verdes — o
  Gitleaks com `0 commits scanned`, a 15.ª medição do 13.6. **Smoke E2E: 32
  passed, 6 skipped** (eram 31: o novo é o 401 de `POST /api/admin/plan-hours`
  sem sessão). A `dev` foi realinhada por fast-forward.
- **A primeira leitura, pelo dono, às 17:32 UTC: 169,72 h** no workspace —
  esta API **48 h**, o `NetsheetEngine` **~121 h** (71 %). O arco marcou 23 %
  e a projeção do mês **603 h (80 %)**. A projeção é no ritmo do mês inteiro,
  que carrega os 24,8 h/dia de antes de 06/10; entre a leitura manual de 06/10
  (124,27 h) e esta, o workspace andou **12,2 h/dia** — ~441 h no mês. As
  leituras seguintes puxam a projeção para lá sozinhas.
- **A contagem automática virou dívida com gatilho** (decidido pelo dono em
  09/10, linha nova no §16): o `NetsheetEngine` contaria as próprias horas e o
  run diário da Newra perguntaria uma vez por dia — até ~7,5 h/mês dele, uma
  migration, um segredo nos dois serviços. **Gatilho: a projeção do workspace
  acima de 600 h em duas leituras seguidas.** A primeira já deu 603 h, pelo
  atraso acima; **releitura sugerida em ~16/10**.
- **Com isso o 13b fecha.** E o 13a junto: o ensaio do alerta, disparado no
  mesmo dia com o ok do dono, entregou o e-mail (item 92). **Próximo: o 13c.**

### 94. A métrica de leitura volta a medir leitores ✅ 2026-10-09

O 13.4 da §23 do plano de observabilidade (PR 13c; branch
`observability/fase-13c-reading-metric`). Em 01/10 a `/admin/metrics` marcava
`article_scroll_25/50/90` em **1.036 · 1.035 · 1.034 contra 0 aberturas**, e
"leitura completa 0 %" — o numerador contava as nossas ferramentas, e o
denominador era o clique no card, que quem chega pelo buscador não dá.

- **O inventário, medido antes do código, como a §23 manda:**
  - **as quatro ferramentas expõem `navigator.webdriver === true`** — o
    Chromium do Playwright (`chromium_headless_shell-1234`, o do Smoke, da
    baseline e do `admin:capture`) e o do Lighthouse CI (`@lhci/cli@0.15.1`,
    o da action `v12.6.2`, contra uma página local que devolvia o valor). O
    Lighthouse ainda se apresenta como "moto g power (2022)", Chrome/136 — o
    user agent não serviria de sinal;
  - **as janelas das ferramentas, pelo GitHub:** 32 execuções do Lighthouse
    desde 17/08 (4–5 min, 21 carregamentos cada) e 37 do Smoke (~8 min);
  - **o cruzamento com o `ProductEvent` de produção** (pelo MCP do Neon,
    que o dono conectou depois de o classificador recusar a string de
    conexão; só leitura) **derrubou a hipótese de partida.** São **1.060
    sessões** com `article_scroll_90` nos 90 dias, e **só 45 (4 %) caem nas
    janelas das ferramentas** — 32 do Lighthouse, 13 do Smoke. **As outras
    1.015 são robôs que executam JavaScript:** de 29/08 a 19/09, a qualquer
    hora do dia, 942 em `/news/[id]` e 73 em `/article/[date]`, metade em
    `/en`, cada uma numa sessão própria;
  - **a assinatura é a mesma nas 1.060:** exatamente três eventos (25, 50 e
    90 %) e **nenhum outro** — nem `homepage_view`, nem clique —, e em
    **97,6 %** os três limiares saem em menos de um segundo (530 no mesmo
    milissegundo; o maior intervalo, 28 s). É renderizar e ir embora, sem
    rolar. **Quem os tira da métrica é a saída (2), não a (1)**: se esses
    robôs expõem `navigator.webdriver` não se sabe, e não precisa;
  - **os eventos de robô param em 19/09 às 12:04** (a API suspensa) **e não
    voltam depois de 01/10**: de lá para cá só o Lighthouse gera rolagem
    (três por execução, na `/pt-BR/article/<dia>`), o Smoke quase nunca gera
    evento (uma `homepage_view` em nove execuções), e **não há linha nenhuma
    desde 06/10 às 19:20**. Ausência de visitante ou ingestão perdida (a
    borda do Render recusando a Vercel, armadilha 45, já pegou um
    `POST /api/events` em 01/10) — os dados não separam as duas, e é a
    conferência depois da promoção que separa: o `article_view` tem de
    aparecer.
- **As três saídas da §23, na ordem dela, as três com guarda:**
  1. `isTrackingAllowed()` recusa `navigator.webdriver` (não é oposição — é
     que não há leitor), e o `track()` pergunta a ele;
  2. o `ScrollDepth` **só conta depois da primeira rolagem**: a medição da
     montagem fazia texto curto "nascer lido", e o `resize` da captura de
     página inteira esticava a viewport até o texto inteiro "passar" — ele
     mede, mas não acorda a medição;
  3. **evento novo, `article_view`** (o catálogo vai a 13), emitido pelo
     próprio `ScrollDepth` uma vez por montagem, com a mesma chave dos
     limiares. A API cruza o par (sessão, conteúdo): `readingDepth.viewed` e
     `completed`, e a taxa é `completed / viewed` — nunca passa de 100 %, e o
     90% sem visualização na janela (o de antes, ou o de uma ferramenta) fica
     fora do numerador. `opened` continua sendo o clique (CTR).
- **A tela** (`lib/reading-depth.ts`, `readThroughOf`): a leitura completa
  primeiro, as telas vistas ao lado, os cliques em card por último e com a
  ressalva. Campo ausente — a API de produção até a promoção — desenha
  "indisponível" (armadilha 37); nenhuma tela vista é "—", nunca 0 %.
- **Guardas primeiro, vistas reprovando (16), e mutações A1.87–A1.92**, as
  seis reprovando pelo teste certo, com os dois controles verdes. **1.478 →
  1.483 na API, 1.000 → 1.009 no web.**
- **Fica por medir, depois da promoção:** (a) uma execução do Smoke e uma do
  Lighthouse sem nenhuma linha de `ProductEvent` na janela delas — a prova
  de que o filtro funciona no fio, que só a credencial do Neon lê; (b) a
  primeira semana de `viewed`/`completed`. Os `scroll25/50/90` crus seguem
  carregando as linhas das ferramentas até saírem da retenção de 90 dias
  (~30/12) — a taxa já não as usa.

### 95. O Gitleaks varre o que o push trouxe — merges incluídos ✅ 2026-10-09

O 13.6 da §23 do plano de observabilidade (PR 13d; branch
`observability/fase-13d-gitleaks-range`, empilhada no 13c). Quinze medições de
`0 commits scanned` num push de merge, de 07/09 a 09/10/2026, inclusive nas
promoções #215, #251, #272 e #277.

- **A causa estava no código da action, sem entrada que a mude.** No SHA
  fixado (`gitleaks-action` v3.0.0), o `push` usa
  `--no-merges --first-parent <primeiro>^..<último>`: o commit de merge é
  pulado e os commits do branch não são descidos. O `BASE_REF` só troca a
  ponta de baixo. **Refeito à mão:** o merge do #279 = 2 commits (a action:
  0); a promoção #277 = 15 commits com 5 merges (a action: 0).
- **O PR fica com a action** (o comentário no PR), com `pull-requests: write`
  só no job dela; **o `push` roda o binário** (8.24.3, a versão padrão da
  action), baixado do release e **conferido por sha256 fixado antes de
  executar**, sobre `$BEFORE..$AFTER` do evento (por `env:`). O resumo diz o
  intervalo, os commits e os merges. Sem `before` utilizável, varre a ponta e
  avisa — o histórico inteiro reprovaria pela fixture do #160.
- **Guardas:** 7 no `workflow-hardening.test.ts`, vistas reprovando — e uma
  delas reprovou por engano (o "nada de `latest`" casava o `ubuntu-latest`),
  corrigida antes de servir. Mutações **A1.93–A1.96**. **1.478 → 1.485 na
  API** sobre a `dev`; **1.490 com o 13c**.
- **A empilhada no 13c é de propósito:** os dois PRs escrevem no mesmo ponto
  do `guard-mutations.mjs`, deste arquivo e do `CLAUDE.md`; o rebase resolveu
  o conflito aqui (e a suíte achou o `},` que a resolução tinha comido — o
  `guard-mutations.test.ts` importa o script). Depois do merge do #280, o PR
  do 13d mostra só o que é dele.
- **Provado no merge do #281 na `dev`** (09/10, 19:19 UTC, run
  37979423830): o resumo disse `74d45f1..cf3a193`, **3 commits, 1 merge**, o
  sha256 `OK`, e o Gitleaks **varreu 2 commits, sem vazamento** — o merge
  limpo não tem patch próprio. Seis minutos antes, o merge do #280 (ainda a
  action) deu **`0 commits scanned`** sobre 4. **A primeira medição com
  número.** Fica a da `main`, na segunda promoção.
- **Sobra uma dívida com gatilho (§16):** o conteúdo próprio de um merge — a
  resolução de conflito feita à mão — não é varrido nem aqui nem no PR. O
  botão do GitHub só faz merge limpo; o gatilho é a próxima sincronização
  `main → dev` com conflito.

### 96. A Veja Saúde fica, e a falha rápida de rede do feed ganha uma nova tentativa ✅ 2026-10-09

O 13.5 da §23 do plano de observabilidade (branch
`observability/fase-13e-feed-failures`). A §23 pedia medir o feed de um
datacenter e decidir se a Veja Saúde saía, como o Drauzio saiu no #243.

- **A `SourceHealth` de produção respondeu antes da medição** (MCP do Neon,
  só leitura): a Veja Saúde **passou em 6 de 8 runs** de outubro, com as
  falhas em 01/10 e 05/10 (`fetch failed`, ~1,7 s). **Cinco feeds** falharam
  do mesmo jeito em 9 dias — Folha 3, Veja Saúde 2, Olhar Digital 1,
  Trivela 1, Drauzio no último run com ele —, entre 0,8 e 2,2 s, **nunca dois
  dias seguidos**, e **a etapa 1 saiu degradada em 5 de 9 dias**. Bloqueio de
  datacenter falha todo dia; isto é rede. A medição no runner perdeu o objeto.
- **E o dado não dizia mais por dois motivos:** o `failureReason` gravava só
  `fetch failed` (o undici põe o motivo no `cause`, que só ia ao log do
  Render), e não havia nova tentativa nenhuma.
- **Decidido pelo dono em 09/10:** a fonte fica; o `TypeError` do próprio
  `fetch()`, abaixo de 5 s, repete uma vez depois de 2 s — prazo estourado,
  XML inválido e falha lenta não; o `failureReason` passa a dizer
  `fetch failed (ECONNRESET)`.
- **Guardas:** 8 testes no `rss.provider.test.ts` (5 vistos reprovando; os 3
  de "não repete" são segurados por mutação). Mutações **A1.97–A1.101**.
  **1.490 → 1.498 na API.**
- **Depois da promoção:** menos dias de `FAILED` na `SourceHealth`, e a causa
  gravada. **Gatilho para reabrir:** uma fonte com `FAILED` em mais de dois
  dias de uma semana com a nova tentativa no ar.

### 97. Os fluxos com login do Smoke ficam desligados — e o login é perguntado todo dia, sem segredo no CI ✅ 2026-10-09

O 13.7 da §23 do plano de observabilidade (branch
`observability/fase-13-7-login-probe`). A §23 o chamava de "decisão, não trabalho": ligar os
seis testes pulados (cinco de leitor, um de admin) pede o `NEXTAUTH_SECRET`
de produção no CI.

- **A análise, feita com o dono, e a pesquisa:** conferido no código, o
  papel vem do token (`lib/auth.ts` → `token.role`; a API confia no claim),
  então quem tem o segredo forja sessão de **admin**. Os segredos de Actions
  não chegam a PR de fork nem do Dependabot (docs do GitHub), mas o passo do
  Playwright executa `node_modules` com o segredo no ambiente — e o worm
  **Shai-Hulud** (npm, set. e nov. de 2025) roubou segredos de CI por esse
  caminho, inclusive o da PostHog. Environment restrito à `main` não ajuda.
  É o CICD-SEC-6 do OWASP CI/CD Top 10. O ganho dos seis testes é **um**
  defeito — o par `AUTH_JWT_SECRET` divergente, todo leitor logado em 401 —,
  que já aconteceu uma vez.
- **Decidido pelo dono em 09/10: não ligar, e medir o defeito sem segredo.**
  `GET /api/health/auth` na API aceita só um JWT `purpose: 'health-probe'`
  (sem papel, sem sessão; nenhuma outra porta o aceita); a rota irmã do web
  o assina com o segredo da Vercel e pergunta, guardada pela ISR por um dia e
  respondendo 200 até na falha (o resultado de hoje tem de substituir o de
  ontem); o cron a invalida e a pede com o conjunto do dia; e o Heartbeat
  ganhou a pergunta `login`, lida do cache da Vercel.
- **Duas guardas que já existiam pegaram o que faltava:** `bff-error-log`
  (dois `catch` mudos na rota nova) e `bff-route-seam` (a terceira chamada
  `fetch` crua do BFF, achada sozinha pelo parser).
- **Mutações A1.102–A1.106. 1.498 → 1.527 na API, 1.009 → 1.018 no web.**
- **Promovido no #285 (09/10, 22:18 UTC) e medido:** a sonda **aceita** em
  produção (`"ok":true`). E a medição achou a **armadilha 48**: o `fetch` com
  `cache: 'no-store'` tornava a rota dinâmica (build `ƒ`; em produção, `MISS`
  e um `checkedAt` novo a cada pedido — cada um chamava o Render). Corrigido
  com `next: { revalidate: 86400 }` (build `○`), guarda no
  `rendering-mode.test.ts` e mutação A1.107, num PR próprio.
- **A correção promovida no #287 (23:19 UTC) e medida:** às 23:15, antes,
  `MISS`/`MISS` com dois `checkedAt`; às 23:20, `PRERENDER`/`HIT` com o mesmo
  `checkedAt` (23:19:56, a sonda do build, `"ok":true`). Fica a pergunta
  `login` do Heartbeat de 10/10. **Gatilho para reabrir a decisão:**
  leitores com conta de verdade, ou um defeito do caminho logado que a sonda
  não pegue — e aí com um ambiente de teste de segredo próprio.

### 98. A revisão do código da Fase 13, e a terceira promoção ✅ 2026-10-09

A pedido do dono, entre a segunda e a terceira promoção: o código de produção
de #271 a #286 lido de novo, cruzando as peças que conversam entre si (#286,
promovido no #287).

- **Defeito de produto:** o teto de 1.000 h da leitura do Billing só na API,
  e o formulário lendo todo 400 como "abaixo das horas desta API" — o
  `12427` no lugar de `124,27` recebia a mensagem oposta. Hoje o teto é
  `PLAN_READING_MAX_HOURS` em `packages/types`, conferido pela tela.
- **Inconsistências:** `UptimeSeries` duplicada (API e `packages/types`); o
  JSDoc de `getMonthUptimeSeconds` órfão; o `ScrollDepth` com a visualização
  por conteúdo e os limiares por montagem (latente). E prosa velha: "dez
  páginas", "a quinta pergunta", "os 14 do catálogo", o diagrama de sessão
  sem `health-probe`.
- **No mesmo PR:** a armadilha 48 (a sonda do login dinâmica por um
  `no-store`) e o pulo do Smoke escrito como decisão.
- **As 48 mutações da fase rodadas juntas: 50/50.** Novas: A1.107–A1.109.
  **1.527 na API, 1.023 no web.**
- **Terceira promoção, #287 (`4cdc121`, 23:19:17 UTC), medida:** a sonda
  `PRERENDER`/`HIT` com o mesmo `checkedAt`; Gitleaks no push da `main` com
  `d999643..4cdc121` = **5 commits, 2 merges, 3 varridos**, sem vazamento;
  **um processo novo da API às 23:20:41**, 84 s depois do merge (o mesmo
  intervalo da #285) — o código que lê o teto de `packages/types` bootou;
  `POST /api/admin/plan-hours` e `GET /api/health/auth` em 401 sem
  credencial; **Smoke 32/6**, com o pulo saindo "por decisão (13.7)". A
  `dev` foi realinhada.

### 99. A varredura do que o plano de observabilidade fez ao projeto — e a conferência que reprovou ✅ 2026-10-10

A pedido do dono, depois do #288: anotar no plano o que falta e deixar todo
documento vivo do projeto dizendo o que o plano entregou.

- **As pendências num lugar só:** "O que sobra", no fim da §23 do plano —
  com data (a sonda e o Heartbeat de 10/10, o `article_view` e a
  `SourceHealth` da primeira semana, a releitura do Billing ~16/10, o 13.3
  ~17/10, o Ubuntu 26 em 19/10), com gatilho (oito linhas, todas no §16 — o
  13a′, o 13.8, o 13.9, o 13.5 e o 13.7 só moravam nos blocos da §23 e
  ganharam linha lá) e fora do plano (a newsletter, a release da V2,
  `fastify@5`/`next@15`). O estado no topo do plano e o §19 (Fases 12 e 13)
  estavam em 01/10 e 24/09.
- **A guarda da contagem de feeds tinha furo:** o README dizia "twelve
  Brazilian and international RSS feeds" (são onze) e o `feed-count-drift`
  passava — o padrão exigia o numeral colado em `feeds`. A terceira forma
  (até três palavras, só com `RSS` antes de `feeds`) entrou, vista reprovando
  sobre o README.
- **`docs/architecture.md` ainda descrevia a V1** (nove etapas, sem contas,
  sem painel, "DailyMetric indefinida" como toda a retenção). Reescrito contra
  o código — estrutura, as 14 etapas, o fluxo de erro, as três abas, o que
  mede de fora — e a tabela de retenção entrou no `retention-drift`.
- **Os READMEs, a apresentação, o setup e o CONTRIBUTING** ganharam o que o
  plano fez: os portões, as três abas, a observabilidade, o Heartbeat com a
  sonda do login, `guard:mutations`/`gates:rehearse`/`admin:capture`, CodeQL e
  Dependabot. Velhos: "seis workflows … Keep-alive" e o keep-alive "janelado"
  na apresentação, a `dev` "parada desde a V1", a API "suspensa desde 29/08",
  o `?secret=` do `/dev/dashboard` e o disparo devolvendo `status` no setup.
  Dois diagramas (arquitetura e sequência do pipeline) ganharam o fim do cron
  e o Heartbeat — o de sequência dizia que só `started` invalida a ISR —,
  conferidos pelo `mermaid.render`.
- **A conferência (a) do 13c reprovou**, num Lighthouse disparado à mão (run
  38014345418): **cinco `homepage_view`** na janela, um por carga da Home —
  o `HeadlessChrome/154` do runner não declara a automação (o 13c tinha
  medido o lhci local). `--enable-automation` no `.lighthouserc.json`, guarda
  e mutação **A1.110**, e **provado antes do merge** num Lighthouse disparado
  da branch (run 38018246130): **zero** linhas em 12 cargas, com o controle
  positivo — uma visita real gravou um `homepage_view` às 02:53:30.
- **O mesmo run mediu cinco rotas, não sete**: o passo das rotas de detalhe
  tinha 20 s contra uma acordada de ~43 s. Agora acorda com 75 s antes.
  Medianas da branch: 95 · 92 · 94 · 96 · 93 · 96 · 95, a11y/BP/SEO 100.
- **Medidos para os documentos:** cobertura da API **98,63 · 94,01 · 99,69**
  e do web **80,05 · 91,19 · 80,32** (era 74 % em 07/09); produção com 7.386
  notícias de 123 veículos, 77 briefings, e de 01/10 a 09/10 um briefing por
  dia (mediana de 548 colhidas, 8 pelo Gemini e 1 pelo Groq).
- **Testes: 1.529 na API, 1.024 no web** (2.553 em 194). O
  `bff-error-log` ("news sitemap") falhou uma vez na suíte cheia e passa
  sozinho — o `import` frio da rota sob as duas suítes em paralelo;
  anotado, sem mudança.

### 100. O README da Fase 13, e a quarta promoção ✅ 2026-10-10

A pedido do dono, depois do #289: o README dizendo o que a Fase 13 entregou,
e a `dev` inteira na `main` antes da release da V2.

- **O README nos dois idiomas (#290).** O #289 já tinha levado os portões, as
  três abas e o Heartbeat; faltavam três linhas de funcionalidade que a Fase
  13 tornou verdade — **a publicação que confere a si mesma** (o cron pede as
  páginas que invalidou, a sonda do login, o batimento de fora), **o
  analytics com privacidade por padrão** (sem cookie, Do Not Track e GPC,
  automação ignorada, profundidade só depois de uma rolagem, contra o
  `article_view`) e **a nova tentativa do feed** com a causa registrada —, e
  a linha do *Painel* passou a descrever as horas do workspace, a projeção e
  as duas semanas por dia.
- **Três versões da stack tinham ficado para trás do lockfile:** Tailwind CSS
  4.2 → **4.3**, TanStack Query 5.90 → **5.103**, Playwright 1.62 → **1.63**.
  Nenhuma guarda lê versão em prosa; quem achou foi o passo do gerador de
  README que manda conferir toda afirmação contra o arquivo real.
- **A contagem de testes conferida rodando a suíte:** 1.529 + 1.024 em 194
  suítes, a mesma do #289. Paridade dos dois idiomas (21 títulos, 42 itens,
  76 linhas de tabela, 18 cercas, 45 links), sem emoji, links internos
  existentes, badge `CI: PASSING`; o LinkedIn devolve 999 ao `curl`
  (bloqueio de robô), link inalterado.
- **Quarta promoção, #291 (`128252d`, 03:50 UTC), medida.** O lote: #288,
  #289 e #290 — 7 commits, sem migration, env ou dependência, nenhum arquivo
  ignorado na `main`, e **nenhuma mudança de comportamento em produção** (o
  `consent.ts` mudou só no comentário). Gitleaks no push da `main` com
  `4cdc121..128252d` = **8 commits, 4 merges, 4 varridos**, sem vazamento;
  CodeQL e CI verdes; **um processo novo da API às 03:51:52**, ~1,5 min
  depois do merge; **Smoke 32/6**. **O Migrate não dispara**, e é o certo: o
  `migrate.yml` filtra por `prisma/migrations/**` e `schema.prisma` — o corpo
  do #291 dizia "roda sem o que aplicar" e foi corrigido. A `dev` foi
  realinhada (0/0).
- **O que a promoção resolve com data:** o Lighthouse agendado de segunda,
  12/10 12:00 UTC, roda a configuração da `main` — agora com o
  `--enable-automation`, então não deve gravar `homepage_view` (conferir pelo
  MCP do Neon na janela do run).

### 101. A Fase 13 da V2 abre: o inventário reconferido, e o que um release público pergunta ✅ 2026-10-10

A pedido do dono, depois do item 100: reescrever o inventário da Fase 13
(§28 do plano V2, escrito em 25/08) com o estado real, e pesquisar se o
projeto fica pronto para o release quando ela fechar. Branch `release/v2.0`.

- **O que já estava fechado sem a fase fazer nada:** a varredura de
  dependência que a 13.S dava como inexistente (Fase 10 da observabilidade,
  05/09), o error rate e a latência da §26 (Fase 5), a documentação da 13.4
  menos o `CHANGELOG`, a cobertura com os dois pisos, e metade do "o gate
  reprova quando deve" (110 mutações, o `pnpm audit` de 06/10, o ensaio do
  Heartbeat). A tabela da 13.7 envelheceu na direção boa.
- **O "Trecho" sem teto (13.8).** A `/news/[id]` rotula o corpo do feed como
  trecho e não corta: nas 100 notícias mais recentes de produção, G1 com
  mediana de **2.334** caracteres (máximo **14.954**) e Valor com **2.747**
  (máximo **13.644**). O rótulo mente, e a jurisprudência sobre o art. 46,
  I, "a", da Lei 9.610/98 pesa contra a reprodução integral.
- **O aviso de privacidade.** Das 16 páginas, nenhuma é de privacidade ou
  termos; a conta guarda nome e e-mail, e o art. 9 da LGPD pede a informação
  "clara, adequada e ostensiva". Já era caixa da 13.S; continua aberta.
- **O fim de suporte (13.10), conferido nas páginas oficiais:** `next@14`
  sem suporte desde 26/10/2025, `fastify@4` desde 30/06/2025 — e o
  `next@15` sai em **21/10/2026**, então os gatilhos escritos como "o Next
  15" passam a ser "o Next 16". As advisories estão aceitas uma a uma
  (a GHSA-h25m-26qc-wcjf exige Server Action, que o app não tem); o fim de
  suporte em si não estava escrito em lugar nenhum.
- **O domínio próprio (13.9), se o dono decidir:** destrava a newsletter (o
  Resend verifica com SPF/DKIM no DNS de quem possui o domínio).
  `newranews.com.br` (Registro.br, R$ 40/ano) e `newranews.com`
  (Cloudflare, US$ 10,46/ano até 01/11/2026) livres em 10/10. O endereço
  atual está em 15 arquivos versionados fora de `docs/`, mais variáveis na
  Vercel e no Render e as URLs de callback do OAuth.
- **Duas decisões escritas, não trabalho:** o banco sem cópia fora do Neon
  (o plano gratuito restaura até 6 h para trás) e o Hobby da Vercel como uso
  não comercial.
- **LCP medido para a §31** (run 38018246130, medianas de 3): 2,42 s na
  `/news/[id]`, 2,72–2,95 s nas outras seis; CLS 0; TBT 90–181 ms.

### 102. As duas cotas do Hobby da Vercel antes de estourarem: uma largura por imagem, o dicionário que só as páginas públicas leem, e o ClaudeBot fora das matérias ✅ 2026-10-16

**Por que agora:** a leitura de 16/10 (Usage, 30 dias) deu **Image
Transformations em 3,9K de 5K**, a ≥190 por dia, com os dias 16–30/09 — em
que a cota estava estourada e tudo respondia 402 — valendo ~0 na janela
móvel: **estoura ~20–22/10**. E **ISR Writes em 193,5K** pelo gráfico diário
(o cartão do resumo dizia 173K), a ~8K por dia, estável e sem relação com
deploy: com 16–19/09 saindo da janela, **cruza os 200K ~24/10 e fica acima**
(8K × 30 = 240K). O dono quer as fotos e o Hobby, e escolheu otimizar menos
onde importa menos.

**A pesquisa, com as fontes** (notas completas na pasta da sessão):

- **A imagem é cobrada por par (imagem, largura)** em cada MISS (KB da
  Vercel *reduce-image-optimization-costs*; a chave é projeto + `url` + `w` +
  `q` + `Accept`), e acima da cota a imagem nova responde 402 — o `SafeImage`
  mostra o placeholder. **A ISR, pior:** sem doc específica, o Hobby manda
  "esperar 30 dias", e na comunidade a pausa por ISR foi **da conta** — os
  cinco projetos do time.
- **Com `fill` + `sizes`, o `next/image` põe a maior largura no `src`**
  (`getWidths` e `generateImgAttrs` em `get-img-props.js`, `next@14.2.35`):
  `sizes='96px'` não tem `vw`, então a miniatura levava as nove larguras no
  `srcset` e `w=1920` no `src`. **Medido na Home de produção: as 30 imagens
  com `src` a `w=1920`, e 69,5 KB de atributos de `<img>` no HTML.** O Google
  lê o `src` e diz que nem todo robô entende `srcset`.
- **`unoptimized` com a URL do otimizador no `src` continua otimizada** — o
  `next/image` só deixa de montar o `srcset`; o endpoint valida `w` contra
  `deviceSizes` ∪ `imageSizes` (Next e Build Output API da Vercel) e `q` entre
  1 e 100. O `loader` por imagem foi descartado: repete a mesma URL nove vezes
  no `srcset` e não encolhe o HTML, que também é ISR Write.
- **O Data Cache não é ISR Write** — é outra camada (docs da Vercel, *Data
  Cache*, beta, em Observability → Runtime Cache). Encolher o JSON da API só
  ajuda no que vira prop de componente cliente.
- **next-intl 3.26.5:** a doc da v3 manda `pick(messages, …)` num
  `NextIntlClientProvider`; o `IntlProvider` do `use-intl` **substitui** as
  mensagens no provider aninhado, não mescla.

**O que entrou:**

- **Uma largura só fora do LCP** (`lib/image-widths.ts`): o `StoryImage`
  ganhou `fixedWidth` (ou `sizes`, nunca os dois, pelo tipo); miniatura de
  96 px → **192**, card, líder de categoria e relacionadas → **828**, líder
  sozinho (1.216 px) → **1200**. Os dois heros ficam com o `srcset`. A URL é
  montada igual à do carregador padrão do Next (mesma chave de cache) e a CSP
  não muda (`img-src 'self'`).
- **`Disallow: /_next/image`** no `robots.txt`. O `og:image` e o `image` do
  JSON-LD da `/news/[id]` já apontam para a fonte — o que o Discover e o
  Notícias usam segue rastreável; o `/_next/static` segue liberado. **E o
  ClaudeBot fora das matérias** (abaixo).
- **O dicionário enxuto:** o layout de idioma manda ao cliente só os 19
  namespaces que um componente cliente de página pública lê
  (`PUBLIC_CLIENT_NAMESPACES`, ~10 KB de 31 KB); `/admin`, `/account` e
  `/favorites` — `force-dynamic`, fora da ISR — recebem o inteiro pelo
  `FullMessagesProvider`.

**Medido** num build de produção local contra a API de produção, com o dado
do dia, contra a mesma página em produção (unidades de 8 KB, HTML + RSC):

| Página | Antes | Depois |
|---|---|---|
| Home (`/pt-BR`, `/en`) | 47,5 · 47,0 | **35,7 · 35,5** (−25 %) |
| `/news/[id]` (pt-BR, en) | 31,3 · 30,8 | **25,1 · 24,9** (−20 %) |
| `/article/[date]` | 35,8 | **30,2** (−16 %) |
| `/news` | 33,3 | **27,7** (−17 %) |
| `/article` | 44,6 | **39,0** (−13 %) |
| `/about` | 19,5 | **14,0** (−28 %) |

Larguras por imagem na Home: 13 miniaturas só em `w=192`, 16 cards e médias
só em `w=828`, o hero com o `srcset` de quatro. Atributos de `<img>`: 69,5 →
**20,0 KB**. As 30 carregam (`next start` local, 30/30). **A troca, medida
nas 16 + 13 da Home:** a tela 1x de desktop baixa ~+0,5 MB (cards a 828 em vez
de 384), o celular 2x fica igual e o 3x baixa ~0,6 MB a menos; o LCP (hero)
não muda, e o Lighthouse móvel (DPR 1,75) já pedia 828 e 192.

**A unidade é medida sobre o byte sem compressão** — a Vercel comprime a
escrita da ISR, então o número absoluto do painel será outro; a proporção é o
que este item afirma. **Só o gráfico diário do Usage confirma**, a partir do
primeiro dia inteiro depois da promoção.

**Guardas, vistas reprovando** (A1.111–A1.125 no `guard-mutations.mjs`;
`image-optimizer.test.ts` saiu de `EXCLUDED` e entrou na tabela):
`tests/security/image-optimizer.test.ts` (larguras na lista do otimizador, a
URL igual à do carregador do Next, o `next/image` de verdade sem `srcset`, só
os heros com `sizes`, varrendo todo `app/` e `components/` — a primeira versão
olhava só `components/editorial/`, achado da revisão antes do merge),
`tests/lib/robots.test.ts` (avalia as regras pela RFC
9309, com o grupo escolhido como o robô escolhe) e `tests/lib/client-messages.test.ts` (o recorte derivado pelo parser,
nas duas direções; componente privado só em tela com o dicionário inteiro; o
inteiro só em `force-dynamic`).

**Quem gasta as duas cotas é um robô só, e ele saiu das matérias.** O log de
CDN de 16/10, de 01:39 a 18:25 UTC (`vercel logs requests`, 867 requisições
deduplicadas), deu o **ClaudeBot** (Anthropic) em 817 delas: **578 das 597
regenerações de página** — `/news/[id]` em MISS, 318 matérias, cada uma nos
dois idiomas, numa rajada às 14 UTC com pico de 155/min — e **as 167
transformações de imagem**. O resto foi o cron e as minhas sondas. Ele relê o
`robots.txt` a cada 1–2 h e a Anthropic diz que o respeita. Com as páginas mais
leves e só isso, a janela de ISR cruzaria os 200K ~26/10 e chegaria a ~229K em
31/10. **Decidido pelo dono:** um grupo `ClaudeBot` no `robots.txt` com
`Disallow` em `/pt-BR/news/` e `/en/news/` (derivados de `routing.locales`) e
de novo em `/_next/image` — **o robô com grupo próprio ignora o `*`** (RFC 9309,
§2.2.1). A barra final deixa a listagem `/news` aberta; a Home, os briefings e
o `/about` continuam lidos por ele. Projeção com o bloqueio no ar a partir de
~20/10: escrita diária de ~8K para ~0,5K (o cron), janela em ~158K em 31/10.
A projeção supõe que 16/10 é um dia típico — o gráfico diário de ~8K estável
sustenta, e só ele confirma. `tests/lib/robots.test.ts` escolhe o grupo como o
robô escolhe; mutações A1.122–A1.124.

**Promover uma vez só, até ~19/10**: cada deploy de produção zera o cache da
ISR (é por deployment) e os robôs regeneram as `/news/[id]` do zero.

### 103. O 13.3: a terceira tentativa de aquecer, porque 21/10 ficou sem briefing — e o Node do Render só na major ✅ 2026-10-22

**Por que agora:** a pedido do dono, uma leitura das execuções das últimas
semanas. De 01 a 22/10, **21 dias tiveram briefing e um não: 21/10** — sem
`Article`, sem `DailyMetric` (a semanal de 16–22/10 conta 6 dias) e sem uma
`News` com o `createdAt` do dia (de 290 a 430 nos outros). O run não chegou à
etapa 4, ou nem existiu. O Heartbeat de 21/10 reprovou (`o briefing mais novo
é de 2026-10-20`) e o e-mail saiu; 22/10 rodou normal.

- **A série do 13.3, nos logs das doze execuções agendadas do Heartbeat (10 a
  21/10):** sete acordaram a API, em 52.185 a 53.392 ms; cinco a acharam de pé
  (229 ms). Todas as sete acima dos 45 s do gatilho. **Com duas tentativas de
  25 s, o aquecimento desistia dois segundos antes de a API responder, todo
  dia em que ela dormia**, e o briefing dependia do POST de 20 s, que não é
  repetido quando estoura. A causa de 21/10 não é legível (o log da Vercel
  guarda 1 h); o formato bate com a janela curta.
- **O envelope sob o mesmo `maxDuration = 290`:** aquecer `3 × 25 s` + duas
  pausas (105 s), disparar `3 × 20 s` + duas pausas (90 s; eram quatro
  tentativas), esperar o run por 85 s (eram 90) — 280 s mais a margem de 10 s.
  E **a espera era 108 s, não 90**: o `settleRun` dormia 10 s depois do prazo e
  dava à sonda os 8 s cheios; hoje o prazo é teto.
- **A soma virou guarda** (`tests/lib/daily-revalidation.test.ts`): o pior caso
  refeito das constantes, e uma tentativa de aquecer no ar quando a acordada
  medida termina (`API_WAKE_MEASURED_MS`, agora 53.400 ms, o máximo da série).
  Mais dois testes no `daily-news-api.test.ts` (a terceira tentativa; a sonda
  dentro do prazo).
- **O `NODE_VERSION` do Render, achado na conferência de fim de suporte das
  dependências que o dono pediu antes:** fixado em `22.12.0` (dez/2024), atrás
  de todas as correções de segurança de 2025–2026 da linha 22 (março, junho e
  julho de 2026 com *high*), enquanto o CI testava a 22.x mais nova e a Vercel
  publica o web na 24. Agora `"22"`, que o Render resolve a cada deploy; a 22 e
  não a 24 porque o `fastify@4` só declara suporte até a 22. Guarda em
  `apps/api/tests/build/node-version.test.ts`.
- **O resto da conferência ficou como relatório, não como trabalho:** `next@14`
  (e agora o 15, desde 21/10), `react@18`, `fastify@4`, `prisma@5`, `pnpm@9`,
  `eslint@8` e `vitest@2`/`vite@5` estão fora de suporte; `rss-parser` não
  publica desde 04/2023; o `gemini-2.5-flash` não tem data de desligamento, mas
  o Google restringe o acesso a quem já o usava. São majors de framework, que a
  §13.S do plano V2 põe depois da tag — entram como linha da 13.10 dele.
- **Mutações A1.126–A1.131. 1.531 na API, 1.047 no web.**
- **O que conferir depois da promoção:** o Heartbeat verde num dia em que a API
  dormia, e o log de build do Render dizendo `Using Node.js version 22.23.x`
  (se disser 22.12.0, o valor está fixado no painel — Render → Environment).
  **A promoção zera o cache da ISR** (item 102): o gráfico diário de ISR Writes
  da Vercel sobe no dia dela.

### 104. Três advisories de 22–23/10: as duas do `next` aceitas com guarda, e a do `zod` fechada na porta com um teto de 64 KB no corpo ✅ 2026-10-24

**Por que agora:** o CI do #301 (o 13.3, item 103) reprovou no `pnpm audit
--audit-level=high --prod` sem mexer em dependência — três advisories
publicadas ou revisadas entre 22 e 23/10, que reprovam toda branch com o mesmo
lockfile. Decidido pelo dono, num PR separado.

- **GHSA-2464-fhr4-w9xw (*critical*, `next`)** — RCE na biblioteca de imagem
  por trás do otimizador, ao processar SVG; contorno `sharp ≥ 0.35.5`. Não
  alcança: o `sharp` não está na árvore e o `/_next/image` é da plataforma da
  Vercel (a medição de 09/09 da GHSA-2xp9-vwfh-vxw4). **Essa premissa era só
  prosa** e ganhou guarda (`browser-surface.test.ts`: sem `sharp` no
  lockfile, sem `output: standalone`, sem `loader`).
- **GHSA-p3m5-59mp-jv5r (high, `next`)** — exige Server Action; o app não tem
  nenhuma, e a premissa já era teste.
- **GHSA-mrhx-c7xc-m3w5 (high, `zod`) — alcança.** Medido contra o schema do
  `/api/events`: um corpo de 1 MB (o padrão do Fastify) com `[0,0,0,…]` vira
  **1 milhão de issues** (duas por elemento: a interseção valida as duas
  metades), **~265 MB no parse e ~200 MB na mensagem** — uma requisição passa
  dos 512 MB do Render. O `.max(20)` não para a validação, e ela roda antes do
  `preHandler` de autenticação. Sem correção na linha 3; o `zod@4` pede o
  `fastify-type-provider-zod` ≥ 6, que pede o `fastify@5`. **Mitigação:**
  `bodyLimit` de **64 KB** no `buildApp` (`REQUEST_BODY_LIMIT_BYTES`); o maior
  lote legítimo mede 15,7 KB, e no teto o pior corpo custa ~65 mil issues,
  ~27 + 12 MB. Guarda em `tests/security/body-limit.test.ts` (o teto ligado, o
  maior lote cabendo com folga, 413 antes da validação na rota anônima e numa
  protegida, e o custo no teto).
- `docs/security-advisories.md`: três linhas, a seção de medição, as contagens
  (22 → 25) e os dois grupos. Mutações **A1.132–A1.136**; o
  `browser-surface.test.ts` saiu do `EXCLUDED` e entrou na tabela.
- **1.534 na API, 1.044 no web.**
- **O que conferir depois da promoção:** um `POST /api/events` legítimo segue
  em 202 (o lote do navegador nunca passa de ~16 KB), e um corpo de 100 KB
  responde 413.

### 105. O GPTBot e o Applebot fora das matérias — eles mantinham a API do Render acordada 22–24 h/dia ✅ 2026-11-11

**Por que agora:** a análise dos pipelines de 15/10 a 10/11, pedida pelo dono
em 10/11 (`docs/pipeline-action-plan-2026-11.md`, P1). O `DailyUptime` da API
foi de **0,5–7 h/dia até 25/10** para **22–24 h/dia desde 02/11**: **224,6 h
em 10 dias de novembro**, o que projeta ~685 h só para a API num workspace de
750 h dividido com o `NetsheetEngine` — o caminho das suspensões de 29/08 e
19/09. A subida começa no deploy da promoção #304 (26–27/10), que zerou o
cache da ISR (o cache é por deploy). Ninguém soube por 9 dias (P7 do plano).

**A causa, no log de CDN de 12 h de 10/11** (`vercel logs requests --scope
tavinholocos-projects --project newra-news-web --since 12h --json`): 1.817
requisições, ~0 humanas (1 `ProductEvent` humano desde 27/10); o **Applebot
com 638 regenerações (MISS) de `/news/[id]`**, de 14 a 90 por hora, toda
hora; o **GPTBot com 754 requisições** numa rajada às 18 UTC. Cada MISS é uma
regeneração da ISR, e cada regeneração chama a API. O `robots.txt` só tirava
o ClaudeBot das matérias (item 102).

**Decidido pelo dono em 11/11:** os dois entram no grupo do ClaudeBot.

- `apps/web/app/robots.ts`: `userAgent: ['ClaudeBot', 'GPTBot', 'Applebot']`
  — um grupo só com três `User-agent` (RFC 9309, §2.1), o mesmo `disallow`
  (o otimizador de imagem, que o grupo próprio não herda do `*`, e
  `/{locale}/news/`). A listagem `/news`, a Home, os briefings e o `/about`
  continuam abertos aos três; o grupo `*` não muda.
- `apps/web/tests/lib/robots.test.ts`: os três testes do ClaudeBot viraram
  `it.each` sobre os três robôs; **o grupo `*` não muda** (Googlebot, Bingbot,
  `Applebot-Extended` e `OAI-SearchBot` com `allow: /` e só o otimizador
  fora — os dois últimos são *product tokens* diferentes e não casam com o
  grupo); e **o texto que o Next serializa** (`resolveRobots` do
  `next@14.2.35`) põe os três `User-Agent` seguidos, antes das regras das
  matérias. Mutações **A1.137–A1.139** (os dois saindo do grupo; o Applebot
  sozinho saindo; um robô de busca entrando por engano).
- `apps/web/CLAUDE.md`: a regra do grupo próprio, com os três e o porquê —
  robô que lê as matérias custa **hora do Render**, não só ISR Write.
- **A `dev` estava um commit atrás da `main`** (o merge da promoção #304, sem
  conteúdo): alinhada por fast-forward antes do PR, como o `CLAUDE.md` manda.

**A promoção vai sozinha e já** — cada dia custa ~23 h do Render. Promover é
deploy novo, e o cache da ISR é por deploy: conferir antes o Usage de ISR
Writes da Vercel (item D2 do plano).

**Como saber que funcionou:**

- `https://newra-news-web.vercel.app/robots.txt` com os três `User-Agent` no
  grupo das matérias;
- o log de CDN 48 h depois sem Applebot nem GPTBot em `/news/` (mesmo
  comando acima, com `--since 12h`);
- **`DailyUptime` abaixo de 10 h/dia em até 3 dias** (a série de 14 dias da
  `/admin`, 13.9). Se outro robô aparecer no lugar deles no log, é o mesmo
  tratamento — com o dono decidindo.

### 106. O `gemini-3.8-flash` no lugar do `gemini-2.5-flash`, que desliga em 01/12 — e o cron interno fora do topo da hora ✅ 2026-11-11

**Por que agora:** P2 e P3 do plano de ação de 11/11
(`docs/pipeline-action-plan-2026-11.md`). Desde 26/10 o briefing caiu para o
Groq em **9 de 16 dias, 4 seguidos (07–10/11)** — o gatilho de "3 dias
seguidos" do §16 disparou —, sempre por 503 "high demand" da Gemini. Os
briefings do Groq saem ~25 % menores e fora do formato ("Introdução",
"Conclusão", `---`, `#` no fim). E os runs que o cron **interno** começava às
**11:00:00 UTC** caíam no Groq **8 de 9 vezes**, contra **1 de 7** dos que o
cron da Vercel começava às ~11:30 (correlação medida, causa não provada).

**O prazo:** a página oficial de descontinuações
(`aistudio.google.com/docs/deprecations`, relida em 11/11) dá o
`gemini-2.5-flash` com **desligamento mais cedo em 01/12/2026**, e daí em
diante as chamadas são **roteadas sozinhas para o `gemini-3.5-flash-lite`** —
o `modelVersion` gravado no briefing passaria a mentir, e a qualidade mudaria
sem PR. A mesma leitura, mais a página de preços: `gemini-3.8-flash`
(02/09/2026), `gemini-3.6-flash` e `gemini-3.5-flash-lite` têm nível gratuito
e nenhum tem data de desligamento; o `gemini-3.7-flash` já roteia para o
3.8. **O limite diário do nível gratuito não é publicado** — só aparece em
`aistudio.google.com/rate-limit`, com a conta.

**Decidido pelo dono em 11/11:** `gemini-3.8-flash`.

- **O modelo e o horário mudam em seis lugares**: o default de
  `apps/api/src/config/env.ts`, o `value:` do `render.yaml`, o
  `apps/api/.env.example`, a tabela do `docs/setup.md` e as dos dois READMEs.
  `CRON_SCHEDULE` vai a **`20 8 * * *`** (11:20 UTC) — a disputa com o cron da
  Vercel continua resolvida pela idempotência (`already-running` →
  espera). A prosa que dizia "os dois apontam para o mesmo instante" (o
  cabeçalho do job, os READMEs, o `apps/web/CLAUDE.md`) foi corrigida.
- **A leitura da resposta da Gemini junta as partes** (`responseText` em
  `providers/ai/gemini.provider.ts`): era `parts[0].text`. A linha 3.x tem
  raciocínio ligado por padrão, e a documentação diz que a assinatura dele pode
  vir em qualquer parte, sem prometer o texto numa parte só — um briefing
  partido perderia a segunda metade em silêncio. A parte com `thought: true`
  fica de fora. O pedido não manda `temperature` nem `thinking_budget`, que a
  página de migração do 3.8 manda tirar, então não muda.
- **Guarda nova: `apps/api/tests/build/env-defaults.test.ts`.** O `.default()`
  de cada campo do `envSchema` (pelo parser) contra o `render.yaml` (com duas
  exceções declaradas, `NODE_ENV` e `SITE_URL`), o `.env.example` e as três
  tabelas; nenhum modelo com desligamento anunciado no default; e o cron
  interno fora do minuto zero. Mutações **A1.140–A1.143**. Seis testes novos
  no provider da Gemini.

**O que é do dono depois da promoção:** o `render.yaml` é Blueprint, mas a
configuração da API vive no painel do Render (o `CLAUDE.md` da raiz, "As duas
plataformas publicam pela `main`"). **Conferir em Environment que
`GEMINI_MODEL` = `gemini-3.8-flash` e `CRON_SCHEDULE` = `20 8 * * *`**; se o
painel mantiver os valores antigos, mudar à mão. Uma geração real com o
modelo novo exige a chave de verdade — as do `apps/api/.env` são
placeholders —, então o ensaio é o primeiro run depois da promoção.

**Como saber que funcionou:** o evento da etapa 6 e o `modelVersion` do
briefing com `gemini-3.8-flash`; nos 7 runs seguintes, **fallback para o Groq
em no máximo 1**. Se o 3.8 der 503 como o 2.5, o horário não era a causa — e
a próxima pergunta é o limite do nível gratuito na página da conta.

> **Reconferido em 13/12/2026, com o PR ainda aberto — e o prazo passou.**
> A página de descontinuações, relida hoje, confirma: desde **01/12** o
> endpoint do `gemini-2.5-flash` **roteia para o `gemini-3.5-flash-lite`**, e
> o `gemini-3.8-flash` segue estável, sem data de desligamento. Em produção
> (Neon), o `modelVersion` dos briefings de dezembro continua dizendo
> `gemini-2.5-flash` — que é o valor da variável, não o modelo que
> respondeu —, e **o tamanho caiu pela metade no mesmo dia**: 8–10 mil
> caracteres em novembro, 4–5 mil desde 01/12, e **dois briefings publicados
> com ~610 caracteres, cortados no meio da frase** (06/12, "A Austrália segue
> na vanguarda da fiscal"; 11/12). Um corte desses não é limite de tokens: é o
> `parts[0].text` lendo só a primeira parte de uma resposta que o modelo
> novo devolve partida — exatamente o que o `responseText` deste PR corrige.
> **Causa provável, não provada**: sem a chave de produção não há ensaio; a
> prova é o primeiro run depois da promoção (briefing de 8 mil ou mais
> caracteres, `modelVersion` `gemini-3.8-flash`). O portão de saída deixou
> passar porque tem teto e não piso — corrigido em PR próprio (item 111).

### 107. A seleção do briefing com teto por fonte — o G1 era 61,6 % das citações ✅ 2026-11-11

**Por que agora:** P4 do plano de ação de 11/11
(`docs/pipeline-action-plan-2026-11.md`). A etapa 5 pegava as **15 mais
recentes por `publishedAt`**, e às 08:00 de Brasília quem publicou por último
é o G1: **61,6 % das citações desde 10/10, contra 25,7 % da colheita**.
NewsData (~19 % da colheita), TechCrunch e Trivela nunca foram citados. O
portão 5.5 media **três fontes (o mínimo) na maioria dos dias** e **bloqueou
os runs das 11:00 de 02/11 e 06/11** ("2 distinct sources < 3, even among
30"); o cron das 11:30 refez e passou. E itens da ESPN chegavam ~0,9 h no
futuro e furavam o topo da ordenação.

**Decidido pelo dono em 11/11:** teto de **3 de 15**.

- `apps/api/src/services/briefing-selection.ts` (novo, puro):
  `selectBriefingItems` em duas passadas — recência **com teto** entre as das
  últimas 24 h, depois recência **sem teto** completando o que faltou. A
  chave de ordenação é o `publishedAt` **limitado a agora**. A etapa 5 e o
  alargamento do portão (30) chamam a mesma função; o evento da etapa 5
  passou a dizer `sources` e `perSourceCap`.
- O `gates:rehearse` reconstrói o alargamento com a mesma função (antes,
  `take: 30` por `publishedAt`).
- **Guarda:** `tests/services/briefing-selection.test.ts` (dez testes: o teto,
  o preenchimento quando faltam fontes, a matéria velha que não entra no
  lugar da fresca e entra quando é o que há, o item do futuro, o empate, a
  ordem de saída, o alargamento) e um teste de fiação no `pipeline.test.ts`
  (o que vai à IA tem no máximo três do G1). O teste do portão continua
  cobrando o bloqueio quando a colheita é pobre de verdade.
- Prosa: os dois READMEs, `docs/architecture.md`, `docs/presentation.md`, o
  `data-flow.mermaid` e uma seção nova no `apps/api/CLAUDE.md`.

**O ensaio antes do merge — só leitura, no Neon de produção (MCP), sobre as
30 colheitas de 12/10 a 11/11.** A colheita de cada dia foi reconstruída das
`News` gravadas até o fim do run `SUCCESS` daquele dia; a regra antiga
aplicada a ela bate com as citações reais da `BriefingSource` (fontes e fatia
do G1) em 17 dos 30 dias — a diferença provável são as matérias re-coletadas
de dias anteriores, que não estão nas `News` do dia. 21/10 não tem run.

| | Fontes distintas por dia | G1 nas citações |
|---|---|---|
| citações reais | 3–8 (3 em 17 dias) | 13–87 % |
| regra antiga, reconstruída | 2–9 (2 em 4 dias) | 13–93 % |
| **regra nova** | **6–9** | **20 % em todos** |

A primeira passada completou as 15 nos 30 dias (o preenchimento sem teto
nunca foi preciso), e a matéria mais velha escolhida passou de **0,4 h para
1,6 h** em média (de 1,0 h para 4,6 h no pior dia).

**Como saber que funcionou:** nos 7 runs depois da promoção, **≥ 5 fontes**
na etapa 5.5 (`sources` no evento), **G1 abaixo de 35 % das citações** e
**nenhum bloqueio de diversidade**.

### 108. A etapa 8.5 só varre o acervo inteiro quando as regras mudam ✅ 2026-11-11

**Por que agora:** P5 do plano de ação de 11/11
(`docs/pipeline-action-plan-2026-11.md`). A etapa 8.5 levava **~49 s de um run
de ~75 s** varrendo ~10,5 mil linhas para **mudar zero**. Os runs foram de 76
a 144 s, e o cron da Vercel espera o run por **85 s**
(`PIPELINE_SETTLE_MAX_MS`); quando é ele quem dispara, um run mais longo fica
sem o `refresh()`. Em **02/11 o run levou 85,05 s**, a sonda do login ficou
na véspera e o Heartbeat reprovou — o único vermelho em 15 dias. Subir a
janela não é saída: o `maxDuration` é 290 s e o aquecimento pode levar 75.

**A correção:** a ingestão já grava o que é novo com as regras atuais, e o
que está gravado só muda quando uma regra muda. Então a etapa passou a ter
**dois modos**, e o evento diz qual rodou:

- **`full`** quando não há varredura anterior ou quando a anterior foi feita
  com outra versão das regras — é o dia em que uma correção alcança o
  acervo, e "o acervo converge no dia seguinte ao deploy" continua valendo;
- **`incremental`** quando a anterior terminou com a versão atual: só as
  linhas com `createdAt` desde o **início** dela (`sweepStartedAt`).

`planRenormalization` lê o último evento `INFO` da 8.5, e não o do último run
— um run cuja 8.5 falhou não grava o `INFO`, e o seguinte cobre o buraco. O
evento grava `rulesVersion`, `mode`, `since` ou `reason`/`previousVersion`,
`sweepStartedAt` e `durationMs`.

**A versão não depende de ninguém lembrar.** `RENORMALIZE_RULES_VERSION`
(`services/renormalize-rules.ts`) é a impressão digital dos arquivos que a 8.5
aplica — `feed-text.ts`, o classificador, `rss-sources.ts`, o próprio
renormalizador e, de `ai-utils.ts`, só as declarações do `decodeEntities` —
**sem comentários e sem espaço** (pelo parser). A guarda
(`tests/services/renormalize-rules.test.ts`) a recalcula e reprova dizendo o
valor novo; documentar uma regra não força uma varredura completa, mudar uma
linha de código força. A mesma suíte cobra que todo import do renormalizador
esteja na lista. Mutação **A1.144** e controle **C.03** (um comentário numa
regra não muda a versão).

- Testes: o plano (sem varredura anterior, outra versão, os eventos antigos
  sem versão, a mesma versão, o `sweepStartedAt` ilegível), o filtro `since`
  no renormalizador, e a fiação no pipeline (incremental com `since`,
  completa sem, o contexto do evento, e o plano que lança degradando a 8.5
  sem abortar o run).
- O `POST /api/jobs/renormalize-news` não muda: continua varrendo tudo,
  `dryRun` por padrão.

**O primeiro run depois da promoção faz uma varredura completa** — os eventos
anteriores não têm `rulesVersion`. Do segundo em diante, incremental.

**Como saber que funcionou:** no evento da 8.5 do segundo run depois da
promoção, `mode: 'incremental'` e `durationMs` **abaixo de 5 s**; o run
abaixo de **40 s**; e a pergunta `login` do Heartbeat verde todo dia.

### 109. O `heading-order` do corpo do briefing: o nível sai da ordem do documento ✅ 2026-11-11

**Por que agora:** P6 do plano de ação de 11/11
(`docs/pipeline-action-plan-2026-11.md`). `/pt-BR/article/2026-11-10` saltava
**de `h1` para `h3`**. O Groq (que serviu o dia) escreveu cinco seções em `##`,
cada uma com um `### Relevância`, e **um `# Síntese` no fim** — lido no Neon
em 11/11 com a lista de subtítulos dos briefings de 05 a 11/11.
`parseArticleBody` (`components/editorial/article-body.tsx`) dava o `h2` à
profundidade **mais rasa do documento, onde quer que ela estivesse**: o `#` do
fim virava `h2` e empurrava os `##` de antes para `h3`. O Lighthouse de
segunda pode cobrar (`heading-order`), e fica mais provável quanto mais o
Groq for usado — 9 de 16 dias desde 26/10.

**A correção:** uma pilha das seções abertas, na ordem do documento. O
primeiro subtítulo é `h2`; um mais fundo que o anterior é filho dele (um
nível abaixo, teto `h4`); um igual ou mais raso fecha as seções até achar o
pai, e sem pai volta a `h2`. Os casos de antes saem iguais (`##`+`###` →
`h2`/`h3`; `###` sozinho → `h2`; `##`+`####` → `h2`/`h3`; o teto em `h4`).

- **Guarda com caso real:** o corpo de 10/11 como fixture
  (`apps/web/tests/fixtures/briefing-2026-11-10.ts`, os 6.895 caracteres
  gravados), na propriedade que já existia (o primeiro é `h2`, nenhum sobe
  mais de um nível) junto de quatro formas com a mais rasa no meio ou no fim;
  os níveis exatos do briefing de 10/11 (`2,3,2,3,…,2`); a seção mais funda
  voltando ao nível do pai; e o HTML renderizado do briefing abrindo em `h2`
  com `Síntese` em `h2`. Os testes do `parseArticleBody` que já existiam
  continuam verdes sem mudança.
- `apps/web/CLAUDE.md`: a regra do nível, reescrita.

**Não aberto num navegador:** o banco local não tem o briefing de 10/11, e
um briefing local não exercita o caso; o que mede é o HTML renderizado na
suíte, que é o que o `heading-order` lê.

**Como saber que funcionou:** acessibilidade **100** em `/article/[date]` no
próximo Lighthouse (as rotas de detalhe resolvem o briefing do dia — se for
do Gemini, o caso não aparece; o de 10/11 é que o reproduz:
`/pt-BR/article/2026-11-10` sem salto de nível).

### 110. O alarme que faltou: as horas da API no Heartbeat, por e-mail ✅ 2026-11-11

**Por que agora:** P7 do plano de ação de 11/11
(`docs/pipeline-action-plan-2026-11.md`). As horas da API subiram de ~5 para
**22–24 por dia a partir de 02/11** (robôs regenerando `/news/[id]`, item 105)
e **ninguém soube por 9 dias**. O gráfico existe na `/admin` (13.9), mas
ninguém o abre todo dia, e o `/api/metrics/http` é só de admin — o Heartbeat,
que manda e-mail, não alcançava o número.

**Decidido pelo dono em 11/11:** reprova se **ontem passou de 10 h** (a mesma
linha dos 10 h da série da `/admin`) ou se **o mês passa de 450 h** (deixa
~300 das 750 do workspace para o `NetsheetEngine`).

- **`GET /api/health/hours`** (pública, 10/min): ontem — o último dia
  **inteiro** — e o mês até agora, em segundos crus do `DailyUptime`
  (`getUptimeReading`, duas consultas: a chave única de ontem e a soma do
  mês). Pública porque as horas de instância não são sensíveis e porque o
  batimento roda sem segredo; fatos crus, como o 13b decidiu para o arco.
- **O Heartbeat ganhou a pergunta `hours`**, pedida só com a API já
  acordada (não acorda nada), pulada quando ela não respondeu (uma causa, uma
  linha). O resumo diz os números todo dia (`ontem 4,0 h; mês 30,0 h, ~124 h
  no ritmo do mês`), e a ação da falha diz onde olhar (o log de CDN, o
  `robots.txt`, o Billing).
- **A projeção é a média do mês — decidido pelo dono em 13/12/2026**: horas
  usadas ÷ horas decorridas × horas do mês, a conta do ritmo do arco da
  `/admin` (`planPace`), calada antes de 24 h de mês
  (`MIN_PROJECTION_ELAPSED_HOURS`). O PR propunha "no ritmo de ontem", e o
  dono escolheu a média: o e-mail e a tela dizem o mesmo número. **O custo,
  sabido e aceito:** a média carrega os dias ruins, então depois de corrigida
  a causa o alarme segue vermelho até ela descer — com os números de
  novembro (294 h em 13/11, 3 h/dia dali em diante), ~694 h em 13/11 e abaixo
  de 450 h só em 22/11. Nesses dias o "ontem acima de 10 h" já está verde, e é
  ele que diz se a causa ainda está lá.
- Guardas: a matriz de autorização (pública), a `docs/api.md`, o contrato de
  tipos (exceção: quem lê é o batimento, que não importa nada do projeto), a
  rota, a leitura (ontem pela chave, o dia sem linha como zero, a virada do
  mês), e no batimento os dois limiares, o dia normal, a projeção de 13/11 e
  de 22/11, o silêncio antes de 24 h de mês, a rota sem leitura e a pergunta
  pulada sem API. Mutação **A1.145**.

**O que esperar:** o primeiro batimento depois da promoção **deve reprovar** se
os robôs ainda estiverem na véspera (ontem acima de 10 h) — é o alarme
funcionando. Com o item 105 no ar, o "ontem" cai abaixo de 10 h no dia
seguinte; a projeção do mês segue vermelha até a média descer abaixo de
450 h — num mês que já gastou demais, isso leva dias, e é o custo aceito.

**Como saber que funcionou:** a linha `hours` no resumo do job do Heartbeat
todo dia, com os números; vermelho nos dias acima dos limiares e verde nos
outros.

### 111. O portão de saída ganha piso: o briefing cortado no meio da frase não vai mais ao ar ✅ 2026-12-13

**Por que agora:** o levantamento de 13/12/2026, ao o dono voltar ao
projeto. Desde **01/12** — a data em que o `gemini-2.5-flash` passou a ser
roteado para o `gemini-3.5-flash-lite` (item 106, reconferido) — o tamanho
dos briefings caiu pela metade (8–10 mil caracteres em novembro, 4–5 mil em
dezembro), e **dois foram publicados com ~610 caracteres, parados no meio da
frase**: 06/12 ("A Austrália segue na vanguarda da fiscal") e 11/12 ("…da
bolsa e do dólar\n\nNo"); um terceiro, de 07/12, com 3,7 mil, terminava em
"na redução de". O `modelVersion` gravado seguia dizendo `gemini-2.5-flash`.

**Por que passou:** o portão de saída (6.5) tinha **teto e não piso**. O
único piso era o de forma do `parseMarkdownResponse` (400 caracteres), e 610
passa por ele. A causa provável do corte é o provider lendo `parts[0].text`
de uma resposta que o modelo novo devolve partida — corrigida pelo
`responseText` do #309. Este item é a rede para a próxima vez, por qualquer
caminho.

- **`truncated`, o sétimo check do portão de saída**
  (`providers/ai/output-guard.ts`), **de qualidade** — cai para o Groq uma
  vez; se o Groq também falhar, o dia fica sem briefing. Duas regras: corpo
  abaixo de **2.000** caracteres (`MIN_ARTICLE_CONTENT_LENGTH_TO_PUBLISH`), e
  corpo que **não termina em pontuação final** (`endsAsCompleteSentence`:
  `.`, `!`, `?` ou `…`, com aspas, parêntese ou o `**` de uma ênfase depois).
- **A régua saiu de produção** (Neon, 13/12, os 71 briefings retidos): p5
  **4.052**, p50 7.832, nenhum abaixo de 4.000 antes de dezembro — o piso é
  **metade do p5**; e **os três cortados eram os únicos três sem ponto no
  fim** — os outros 68 terminam em ponto. Os três fins reais viraram casos de
  teste.
- **O painel de portões ganhou o rótulo** ("Cortado ou abaixo do piso";
  `gates-panel.tsx` e os dois dicionários) — a guarda `gate-checks.test.ts`
  do web cobra um rótulo por check da API.
- **Os textos de exemplo das suítes cresceram até o tamanho de um briefing**
  (`output-guard`, `ai`, `prompt-injection`): eram de 330 a 1.058
  caracteres, um quarto do briefing real mais curto, e o piso os reprovaria
  por um motivo que não é o que cada teste mede.
- Mutações **A1.146** (o piso sai) e **A1.147** (a leitura do fim sai).

**Como saber que funcionou:** nenhum briefing com menos de 2.000 caracteres
ou sem pontuação final daqui em diante (Neon: `length(content)` e o último
caractere, por dia). Um bloqueio `stage-6.5:truncated` na tabela de falhas da
`/admin/security` com o Groq entregando é o check fazendo o trabalho; o mesmo
bloqueio **todo dia** é sinal de que o provider ainda lê a resposta pela
metade — e aí é o `responseText` que se olha.

### 112. O Heartbeat pergunta pelo briefing que já devia existir — e para de reprovar de madrugada ✅ 2026-12-13

**O sintoma:** de 01 a 13/12/2026, **8 dos 12 batimentos reprovaram** com "o
briefing mais novo é de ontem" — e o pipeline tinha rodado em todos esses
dias. O agendado das 12:40 UTC passou a ser executado pelo GitHub **entre
03:38 e 06:08 UTC do dia seguinte** (o `schedule` do Actions é despriorizado
e atrasa sem aviso; armadilha já registrada para o keep-alive), horas antes
do cron das ~11:00–11:31 UTC. O `evaluate` perguntava pelo dia do relógio do
runner, que ainda não tinha briefing. Um e-mail de falha que chega todo dia
por nada é um e-mail que se aprende a ignorar — e no meio deles havia
alarmes de verdade (a coleta degradada, os briefings cortados do item 111).

- **`briefingDayFor(now)`** (`apps/api/scripts/heartbeat.ts`): antes de
  **12:00 UTC** (`BRIEFING_DUE_UTC_HOUR`), o dia esperado é o de ontem; dali
  em diante, o de hoje. O briefing de hoje é aceito também antes da hora (o
  agendado que chegou no horário, com o cron já rodado).
- **As Homes e a sonda do login seguem o briefing encontrado**, não o
  relógio: a Home tem de mostrar o briefing que a API diz ser o mais novo, e
  a sonda não pode ser mais velha que ele.
- **A folga é de um dia, nunca de dois** — um briefing de anteontem às 04:00
  UTC reprova, com teste. O resumo diz "(o cron de hoje ainda não rodou)"
  quando perguntou por ontem, e o veredito ganhou `briefingDay`.
- Mutação **A1.148**.

**O que não muda:** o horário do agendado. Movê-lo não resolve um atraso que
o GitHub não promete limitar; a pergunta certa independe da hora em que o
job roda.

### 113. A TechCrunch volta: o feed é pedido com um User-Agent honesto, e a recusa sai com o nome dela ✅ 2026-12-13

**O sintoma:** a TechCrunch falhou **todo dia desde 14/11/2026** (a última
coleta boa foi em 13/11), e todo run desde então saiu com "Collection
degraded" na etapa 1 — o que também esconde, na faixa da `/admin`, as outras
degradações atrás de uma que se repete. A `SourceHealth` gravava "Invalid
character in entity name": a frase do parser sobre uma página HTML.

**A causa, medida em 13/12:** o `fetch` saía sem `User-Agent` próprio (o do
undici é `node`). Sem cabeçalho ou com `node`, a TechCrunch responde **403
`text/html`**; com um nome de produto e um endereço, **200
`application/rss+xml`**. E o provider não olhava o status — mandava a página
de bloqueio ao parser.

- **`FEED_USER_AGENT`** (`providers/news/rss.provider.ts`):
  `NewraNews/1.0 (+https://newra-news-web.vercel.app/about)`, com um `Accept`
  de feed. **Honesto de propósito** — nunca um navegador de mentira, e há
  teste que reprova `Mozilla`/`Chrome` ali. Um veículo que bloqueia leitor
  de feed declarado está decidindo isso.
- **Resposta que não é 2xx falha como `HTTP 403 Forbidden`**, antes do
  parser. A `failureReason` passa a dizer o que aconteceu.
- **Conferido ao vivo, as onze fontes** pelo próprio provider com o cabeçalho
  novo: todas responderam (TechCrunch 20 itens), nenhuma passou a recusar.
- Mutações **A1.149** (o cabeçalho sai) e **A1.150** (o status deixa de ser
  lido).

**Como saber que funcionou:** a partir do primeiro run depois da promoção, a
linha da TechCrunch na `SourceHealth` volta a `OK`, e a etapa 1 deixa de
degradar todo dia.

### 114. Três advisories do `cross-spawn` fecharam o CI de toda branch — corrigidas no lockfile, sem aceite ✅ 2026-12-13

**Por que agora:** GHSA-ghv9-86vm-4v8m (*critical*, publicada em 01/12) e
GHSA-m6qr-m48x-3xhh e GHSA-w3gc-668g-rf8f (*high*, 04/12) reprovaram o
`pnpm audit --audit-level=high --prod` de **oito dos nove PRs** do plano de
ação de novembro (#309–#313, #316–#318) sem que nenhum mexesse em
dependência — o mesmo lockfile, a mesma reprovação. O #308 só passou porque
o CI dele rodou antes de 01/12.

- **O caminho e o alcance:** `@fastify/swagger-ui` → `@fastify/static` →
  `glob@10.5.0` → `foreground-child@3.3.1` → `cross-spawn@7.0.6`. As três
  são injeção de comando ou de argumento **só no Windows**, ao disparar
  processo filho; a API roda no Linux do Render, e a UI do Swagger não é
  registrada em produção desde a Fase 9 (`isDocsUiEnabled`). Alcance zero —
  mas a correção cabe na faixa do pai (`foreground-child` pede `^7.0.6`),
  então não há o que aceitar, como no item 89.
- **A correção:** `"cross-spawn@7": "^7.1.2"` em `pnpm.overrides` (a 7.1.1
  fecha as três; a 7.1.2 é de 29/11). As 44 ocorrências da árvore ficam em
  7.1.2. `pnpm audit --audit-level=high --prod` sai 0: 22 *high* e 3
  *critical*, todas na lista aceita.
- **O mesmo commit já estava no #318** (`8c8844f`, verde no CI), e por isso
  só destravava a ele. Aqui ele vai sozinho para a `dev`; os outros PRs o
  recebem quando a `dev` for mergeada neles, e o #318 casa sem conflito.
- Guardas de build e de segurança da API: 288/288.

## Fase 1 — Setup e Infraestrutura ✅ Concluída em 2026-03-13

### Checklist do PRD (seção 17)

- [x] Monorepo Turborepo + pnpm workspaces
- [x] Packages compartilhados: `@newranews/database`, `@newranews/types`, `@newranews/eslint-config`, `@newranews/tsconfig`
- [x] Docker Compose — PostgreSQL 16 + pgAdmin 4 (`docker-compose.yml`)
- [x] Backend Fastify com TypeScript — `apps/api/src/server.ts` + `app.ts`
- [x] Prisma com schema inicial — 4 models (News, Article, PipelineLog, DailyMetric), 2 enums (Category, PipelineStatus)
- [x] Next.js 14 (App Router) com Tailwind CSS
- [x] shadcn/ui instalado e configurado (New York style, Zinc color, CSS variables)
- [x] Componentes base shadcn/ui: Button, Card, Badge, Input, Skeleton
- [x] ESLint + Prettier em todo o monorepo
- [x] Vitest no backend — `vitest.config.ts` + `tests/setup.ts` + stubs de teste
- [x] CI no GitHub Actions — pipeline lint → test → build com serviço PostgreSQL
- [x] Node.js 22 LTS alinhado em todo o projeto

### Commits desta fase

| Commit | Descrição |
|--------|-----------|
| `98d710c` | chore: initial monorepo scaffolding |
| `6e9e47b` | chore: upgrade Node.js from 20 to 22 LTS |
| `669e9d3` | fix(ci): force Node.js 24 runtime for GitHub Actions |
| `7a42e15` | fix(ci): upgrade checkout and setup-node to v5 for native Node.js 24 support |
| `5f60cbb` | chore: align Node.js config with 22 LTS target |
| `a8cd95e` | feat(web): add shadcn/ui completing Phase 1 setup |

### Decisões técnicas desta fase

- **Node.js 22 LTS** como target — `engines`, `.nvmrc`, `@types/node ^22.0.0`, Dockerfile `node:22-alpine`
- **CI actions v5** (`actions/checkout@v5`, `actions/setup-node@v5`) — elimina warnings de deprecação do Node 20
- **shadcn/ui New York style, Zinc** — mantido padrão; Geist font removida (indisponível no Next.js 14.2), substituída por Inter com `--font-sans`
- **Prisma migrations** — diretório criado mas vazio; primeira migration será gerada ao subir o banco pela primeira vez
- **Stubs de teste** — `apps/api/tests/` tem estrutura pronta; implementação real começa na Fase 2

---

## Fase 2 — Backend Core ✅ Concluída em 2026-03-16

> Referência: PRD seção 17 — "Fase 2 — Backend Core (Semana 3-4)"

### Checklist do PRD

- [x] Configurar plugins Fastify: cors, helmet, rate-limit, swagger
- [x] Implementar `GET /api/health`
- [x] Implementar `GET /api/news` (listagem paginada + filtro por categoria)
- [x] Implementar `GET /api/news/:id`
- [x] Implementar `GET /api/articles`
- [x] Implementar `GET /api/articles/latest`
- [x] Implementar `GET /api/articles/:date`
- [x] Implementar `POST /api/jobs/daily-pipeline` (Bearer token auth)
- [x] Implementar provider NewsAPI (`src/providers/newsapi.provider.ts`)
- [x] Implementar provider RSS (`src/providers/rss.provider.ts`)
- [x] Implementar provider Gemini AI (`src/providers/gemini.provider.ts`)
- [x] Implementar provider Groq AI fallback (`src/providers/groq.provider.ts`)
- [x] Implementar pipeline service completo (9 estágios)
- [x] Configurar cron job com `@fastify/schedule` (trigger diário)
- [x] Escrever testes para todos os services e rotas
- [x] Validar todas as rotas com Zod schemas

### Refatorações pós-fase 2 ✅ Concluídas em 2026-03-17

- [x] Cleanup de artigos >90 dias adicionado ao Stage 8 do pipeline (PRD 3.4)
- [x] Rate limit restritivo na rota `/api/jobs/daily-pipeline` (20 req/min vs 100 global)
- [x] Implementar `GET /api/jobs/:pipelineId` — status de execução do pipeline
- [x] Implementar `GET /api/metrics/weekly`, `/monthly`, `/dashboard` — 3 endpoints de métricas
- [x] Providers reestruturados em `providers/news/` (NewsAPI, RSS) e `providers/ai/` (Gemini, Groq, ai-utils)
- [x] `packages/database/prisma/seed.ts` — seed com dados realistas para todas as categorias
- [x] `docs/architecture.md` e `docs/api.md` preenchidos com documentação real
- [x] Testes atualizados: 131 testes em 16 suites

### Arquitetura de referência (apps/api/CLAUDE.md)

```
src/
├── routes/          # Uma rota por arquivo + schema Zod adjacente
├── services/        # Lógica de negócio (sem dependência do Fastify)
├── providers/
│   ├── news/        # NewsAPI, RSS
│   └── ai/          # Gemini, Groq
├── plugins/         # Registro de plugins Fastify
└── utils/          # errors.ts (erros customizados), schemas.ts (schemas Zod compartilhados)
```

---

## Fase 3 — Frontend Core ✅ Concluída em 2026-03-25

> Referência: PRD seção 17 — "Fase 3 — Frontend Core (Semana 5-6)"

### Commits desta fase

| Commit | Descrição |
|--------|-----------|
| `d84001a` | feat(web): implement global layout with header, navbar, and footer |
| `bb591c5` | feat(web): implement home page with news feed and daily article hero (#30) |
| `a5b727d` | fix(web): upgrade to Tailwind CSS v4 and fix missing styles |
| `8f8f393` | feat(web): implement /news page with ISR, filters, search, and pagination (#31) |
| `ccf6b5d` | fix(web): fix CI build failure and address code review issues in /news page |
| `1d4632c` | fix(api): improve error message when .env file is missing |
| `c59a752` | feat(web): implement /news/[id] individual news page with ISR (#32) |
| `7301248` | fix(web): remove dead prose classes and add aria labels to news placeholders |
| `5c859ee` | feat(web): implement /article and /article/[date] pages with ISR (#33, #34) |
| `f4d6258` | feat(web): implement /about page and enhance global 404 (#36) |
| `36765fa` | feat(web): configure TanStack Query with hooks and refactor client components (#37) |
| `3ebf0fb` | fix: resolve inconsistencies from recent commits code review |
| `58be12b` | feat(web): implement SEO — metadata, Open Graph, sitemap, robots (#38) |
| `ae2c7e3` | feat(web): mobile-first responsiveness improvements (#39) |
| `9e0c2b3` | fix(web): mobile menu covering header on small viewports |
| `c9b7bda` | fix(web): replace undefined brand-700 hover color and sanitize error output |

### Auditoria final pré-Fase 4 ✅

Auditoria completa realizada em 2026-03-25 antes de iniciar Fase 4:

- **Checklist PRD:** 11/11 itens verificados e completos
- **Integração frontend ↔ backend:** 5/5 endpoints compatíveis, tipos compartilhados via `@newranews/types`
- **Bugs corrigidos:** `hover:text-brand-700` (cor inexistente no tema) → `hover:text-brand-900` em 4 arquivos; `error.tsx` sanitizado para não expor `error.message` em produção
- **Build:** lint 0 erros, build limpo (10 rotas)

### Decisões técnicas desta fase

- **Tailwind CSS v4** — upgrade de v3 para v4 (CSS-first config, `@theme inline`, `@import "tailwindcss"`) para compatibilidade com shadcn v4 base-nova style e suporte a opacity modifiers com CSS variables hex
- **ISR com revalidate: 3600** — home page revalida server-side a cada hora
- **Fontes:** Bricolage Grotesque (`--font-display`) para headings, Inter (`--font-sans`) para body via next/font/google
- **`lib/format.ts`** — `CATEGORY_LABELS`, `formatDate()`, `formatArticleDate()` e `toDateSlug()` extraídos para uso compartilhado entre componentes de news e article
- **`generateMetadata()`** — introduzido em `/news/[id]` e `/article/[date]`; título dinâmico + Open Graph tags
- **`ArticleHistoryCard`** — card compacto para grid de artigos (distinto do hero `ArticleCard` da home)
- **`/about` SSG** — página estática sem data fetching; evitou uso de Badge/Card (shadcn base-ui hooks) em favor de elementos nativos compatíveis com server components SSG
- **404 global** — melhorado com ícone `SearchX`, hierarquia visual e descrição, alinhado ao padrão de `/news/[id]/not-found.tsx`
- **TanStack Query v5** — `QueryClientProvider` em `app/providers.tsx`, hooks em `lib/queries.ts` com query key factories hierárquicas; `staleTime: 5min`, `gcTime: 10min`, `refetchOnWindowFocus: false`; `keepPreviousData` para paginação sem flash; client components refatorados de 5-7 useState + fetch manual para `useQuery` hooks
- **SEO completo** — `lib/seo.ts` com constantes centrais (`SITE_URL`, `SITE_NAME`, `SITE_DESCRIPTION`); `metadataBase` + `title.template` no root layout; `generateMetadata()` + OG + Twitter tags em todas as páginas; `opengraph-image.tsx` com `ImageResponse` (edge runtime, 1200×630); `sitemap.ts` (ISR 1h, rotas estáticas + news + artigos, graceful fallback se API indisponível); `robots.ts`; `NEXT_PUBLIC_SITE_URL` env var
- **Responsividade mobile-first** — touch targets: `Input` `h-8→h-9`, botões de paginação `size='lg'`, botão X de busca com `p-1` + `aria-label`; tipografia: `text-2xl sm:text-3xl` nos h1 de listagem; `break-words` em divs de conteúdo de notícia/artigo para evitar overflow horizontal com URLs longas

### Checklist do PRD

- [x] Implementar layout global (header, footer, navbar)
- [x] Página `/` — Home com feed de notícias (ISR)
- [x] Página `/news` — Listagem de notícias (ISR + CSR para filtros)
- [x] Página `/news/[id]` — Notícia individual (ISR)
- [x] Página `/article` — Histórico de artigos (ISR)
- [x] Página `/article/[date]` — Artigo do dia (ISR)
- [x] Implementar busca e filtros por categoria
- [x] Página `/about` e página 404 (SSG)
- [x] Configurar TanStack Query — `QueryClientProvider` + hooks em `lib/queries.ts`
- [x] SEO: `generateMetadata()`, Open Graph tags, sitemap auto-gerado
- [x] Responsividade mobile-first

---

## Fase 4 — Integração e Deploy ✅ Concluída em 2026-08-14

> Referência: PRD seção 17 — "Fase 4 — Integração e Deploy (Semana 7-8)"

### Commits desta fase

| Commit | Descrição |
|--------|-----------|
| `601c1f6` | feat(web): harden Vercel cron route and adjust schedule to BRT timezone |
| `3992903` | feat(web): prepare monorepo for Vercel deployment |
| `bcf997b` | feat(api): prepare backend for Render deployment |
| `287eef5` | fix(api): resolve Prisma type resolution in pnpm monorepo |
| `2ce1f2f` | fix(api): truncate and sanitize news content in AI prompt |
| `cc8c2c5` | fix(api): also truncate description field in AI prompt |
| `cf83180` | fix(api): migrate Gemini provider from deprecated 1.5-flash to 2.5-flash |
| `b231841` | fix: decode HTML entities in news pipeline and handle broken images |
| `e0703fe` | fix(api): handle ISO-8859-1 encoding and extract media images in RSS provider |

### Checklist do PRD

- [x] Configurar Vercel Cron Job (`vercel.json`)
- [x] Implementar API Route de trigger no Next.js (`/api/cron/daily-news`)
- [x] Deploy do frontend na Vercel
- [x] Deploy do backend no Render
- [x] Criar instância PostgreSQL no Neon
- [x] Configurar UptimeRobot para keep-alive
- [x] Configurar variáveis de ambiente em todos os serviços
- [x] Rodar migrations em produção
- [x] Testar pipeline completo em produção

### Validação em produção (2026-08-14)

Verificado ao vivo contra `https://newra-news-web.vercel.app` e `https://newra-news-api.onrender.com`:

- **Pipeline diário:** 89 artigos gerados em 90 dias (17/05 → 14/08/2026), apenas 1 gap (01/06)
- **Confiabilidade:** último mês — 31 artigos, 0 dias de falha, taxa de sucesso 100%, IA: Gemini
- **Volume:** ~250 notícias/dia, ~27s por execução do pipeline
- **Infra:** backend Render com uptime de ~92 dias; todas as rotas do frontend retornam 200; Swagger em `/api/docs`
- **CORS:** configurado para o domínio de produção da Vercel

### Problemas conhecidos (pós-validação)

- [x] **Sitemap com URLs de localhost** — `NEXT_PUBLIC_SITE_URL` ausente na Vercel. Corrigido no código (fallback para `VERCEL_PROJECT_PRODUCTION_URL`) e validado em produção em 2026-08-14 — commit `ea2fb5f`
- [x] **Artigos ausentes do sitemap** — `getArticles(1, 90)` estourava o limite de 50 da API e falhava em silêncio. Corrigido com paginação + `toDateSlug()` e validado em produção (89 URLs de artigos, todas respondendo 200) — commit `5994ce7`
- [x] **Diversidade de categorias reduzida** — NewsAPI substituída pela **NewsData.io** (provider implementado + testes; ver `docs/news-api-alternatives.md`). Pendente: adicionar `NEWSDATA_API_KEY` no Render e validar em produção

### Recomendações pendentes

- [x] **Endpoint de diagnóstico de providers** — `GET /api/health/providers` (protegido) testando ao vivo NewsData/Gemini/Groq, para nunca mais depender de investigação manual. Detalhes: `docs/news-api-alternatives.md` §5

### Pendências pós-Fase 4 (não-bloqueantes)

- [ ] Configurar domínio customizado (opcional) — quando houver, definir `NEXT_PUBLIC_SITE_URL`
- [x] Documentação final (README, docs/) — concluída na Fase 5 (README com screenshots, docs/setup.md, docs/presentation.md, diagramas Mermaid)

---

## Fase 5 — Polish e Portfólio ✅ Concluída em 2026-08-15

> Referência: PRD seção 17 — "Fase 5 — Polish e Portfólio (Semana 9-10)"

### Checklist do PRD

- [x] Refinar UI/UX e animações — item 7: dark mode completo, animações/micro-interações e primeiros testes do frontend (14)
- [x] Gerar diagramas Mermaid (arquitetura, ER, sequência, fluxo)
- [x] Completar documentação do README com screenshots
- [x] Code review geral e refatorações — sem TODO/any/@ts-ignore; logs auditados; removido código morto (`utils/logger.ts`); corrigido erro de tipo latente em teste do web (CI não pegava porque `next lint`/`next build` não typecheckam `tests/`)
- [x] Otimização de performance (Lighthouse score — 96/96/96/100, ver item 5)
- [x] Adicionar loading states e error boundaries — `loading.tsx` + `error.tsx` em `/news` e `/article` (cobrem também `/news/[id]` e `/article/[date]`), `loading.tsx` e `not-found.tsx` em `/article/[date]`
- [x] Preparar apresentação do projeto para portfólio — `docs/presentation.md` (pitch, arquitetura, números de produção, roteiro de walkthrough e perguntas prováveis)

### Melhoria de qualidade nesta fase

- [x] **Typecheck no CI** — scripts `typecheck` (tsc --noEmit) em web, api (com `tsconfig.tests.json` cobrindo `tests/`) e types; passo `pnpm turbo typecheck` no job de lint do `ci.yml`; task no `turbo.json`. Impede que erros de tipo fora do graph de build passem despercebidos (o erro do teste do web voltaria a ocorrer sem isso)
