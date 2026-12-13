#!/usr/bin/env node
// As guardas reprovam quando devem — um comando repetível.
//
//   node scripts/guard-mutations.mjs              # todas as mutações + a cobertura
//   node scripts/guard-mutations.mjs --only A1.05,A1.2   # por prefixo de id
//   node scripts/guard-mutations.mjs --coverage   # só a cobertura (sem vitest; segundos)
//   node scripts/guard-mutations.mjs --list       # a tabela, sem rodar nada
//   node scripts/guard-mutations.mjs --restore    # devolve o que um processo morto deixou mutado
//
// Fase 12 do plano de observabilidade (§22, M1 de
// `docs/observability-acceptance.md`). As onze fases criaram ou estenderam
// dezenas de guardas, e cada uma foi vista reprovando **uma vez**, à mão, na
// sua fase. Este script quebra cada uma de novo, sobre a árvore do momento, e
// confere que ela reprova **pelo teste certo**.
//
// ## Por que texto, e não o Stryker
//
// O Stryker insere todos os mutantes no código de uma vez, atrás de um
// interruptor em tempo de execução (*mutant schemata*). Metade das guardas
// daqui **lê o arquivo-fonte** — veria o código instrumentado — e outra parte
// lê YAML, Markdown e Mermaid, que ele não muta. A mutação aqui é texto.
//
// ## As quatro lições que este script carrega, cada uma de uma rodada perdida
//
// 1. **Mutação que não aconteceu parece guarda que passou.** No 5b, o CRLF do
//    `server.ts` fez uma troca escrita com `\n` não casar nada, e o script de
//    então disse "verde". Aqui o trecho tem de ocorrer **exatamente uma vez**
//    (com o arquivo normalizado para LF), senão a mutação é falha do script.
// 2. **O ANSI do vitest quebrou o regex de `failed`** no mesmo 5b. O resultado
//    sai de `--reporter=json --outputFile`, nunca do stdout — no vitest 2 o
//    JSON do stdout vem misturado com o `console.*` dos testes.
// 3. **Reprovar não basta: tem de ser o teste certo.** Um erro de import, ou
//    outro teste da mesma suíte, também reprova — e não prova a guarda. Cada
//    mutação declara o nome (ou um trecho do nome) do teste que tem de cair.
// 4. **`git checkout <arquivo>` para desfazer uma quebra reverte o trabalho
//    inteiro** se o arquivo não está commitado (lição do 5a). O original é
//    copiado para fora da árvore **antes** de mutar, a restauração escreve os
//    bytes originais, e o arquivo tem de estar limpo no git para ser mutado.
//    Um `finally` não roda se o processo for morto no Windows — daí o
//    `--restore`, que lê o manifesto do que ficou pendente.
//
// ## A cobertura é derivada, não digitada
//
// A lista original do M1 tinha 24 guardas e deixava onze de fora, entre elas
// a da fiação do logger. Aqui o script **lista toda suíte que lê fonte**
// (`createSourceFile`, `readFileSync`, `readdirSync`, ou um helper de `tests/`
// que os usa) e reprova se alguma não estiver na tabela nem em `EXCLUDED`,
// com o motivo. É isso que faz uma guarda nova entrar aqui sozinha.
//
// Fora do alcance, e dito: guarda que **não** lê fonte (as que leem o
// `Prisma.dmmf`, o `printRoutes()` ou o comportamento) entra na tabela quando
// alguém a põe lá — a derivação não a encontra.
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Dentro da árvore e fora do git (`node_modules/` é ignorado), nunca num
// caminho fixo do diretório temporário: a restauração copia o backup de volta
// para o repositório, e um diretório previsível no temp é um lugar onde outro
// usuário da máquina pode plantar o que vai ser restaurado (CodeQL
// `js/insecure-temporary-file`, no PR #242).
const WORK_DIR = path.resolve(
  process.env.GUARD_MUTATIONS_DIR ?? path.join(ROOT, 'node_modules', '.cache', 'guard-mutations'),
);
const BACKUP_DIR = path.join(WORK_DIR, 'backup');
const RESULTS_DIR = path.join(WORK_DIR, 'results');
const MANIFEST = path.join(WORK_DIR, 'pending.json');

const PACKAGES = { api: 'apps/api', web: 'apps/web' };

/** Um `\n` por linha, sempre: o arquivo é normalizado antes de casar. */
const lines = (...parts) => parts.join('\n');

/**
 * A tabela. Cada linha é **uma** quebra, com a guarda que tem de reprovar.
 *
 * - `edits`: trocas `{ find, replace }` aplicadas em ordem; cada `find` tem de
 *   ocorrer exatamente uma vez no arquivo (normalizado para LF).
 * - `dropLine`: tira a única linha que contém o trecho.
 * - `append`: acrescenta ao fim do arquivo.
 * - `create`: cria um arquivo que não existe (e o apaga na restauração).
 * - `expect`: trecho do nome completo (`fullName`) do teste que tem de cair.
 * - `control: true`: mutação inócua — tem de sair **"NÃO reprovou"**. É como o
 *   script se vê falhando.
 */
const MUTATIONS = [
  // ── Fase 10 — a esteira ──────────────────────────────────────────────────
  {
    id: 'A1.01a',
    what: 'um `uses:` sem SHA',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/gitleaks.yml',
    edits: [
      {
        find: 'gitleaks/gitleaks-action@e0c47f4f8be36e29cdc102c57e68cb5cbf0e8d1e # v3.0.0',
        replace: 'gitleaks/gitleaks-action@v3',
      },
    ],
    expect: 'todo `uses:` de terceiro aponta para um SHA de 40 hex',
  },
  {
    id: 'A1.01b',
    what: '`permissions: write-all` na coluna zero',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/ci.yml',
    edits: [{ find: lines('', 'permissions:', '  contents: read', ''), replace: lines('', 'permissions: write-all', '') }],
    expect: 'escrita no `GITHUB_TOKEN` só onde há motivo escrito',
  },
  {
    id: 'A1.02',
    what: '`@types/node` sem aspas numa entrada de `ignore`',
    pkg: 'api',
    test: 'tests/build/dependabot-config.test.ts',
    file: '.github/dependabot.yml',
    edits: [{ find: "      - dependency-name: '@types/node'", replace: '      - dependency-name: @types/node' }],
    expect: 'parseia como YAML, com a forma que o Dependabot espera',
  },
  // ── Fase 1 — o logger ────────────────────────────────────────────────────
  {
    id: 'A1.03',
    what: 'um `console.warn` no fim do arquivo que cegou a varredura por regex',
    pkg: 'api',
    test: 'tests/security/secrets-in-logs.test.ts',
    file: 'apps/api/src/routes/dev/dashboard.ts',
    append: "\nconsole.warn('guard-mutation');\n",
    expect: 'finds no call outside the written exceptions',
  },
  {
    id: 'A1.25',
    what: 'o serializer certo sem ninguém ligado a ele (`logger: true`)',
    pkg: 'api',
    test: 'tests/security/server-hardening.test.ts',
    file: 'apps/api/src/app.ts',
    edits: [{ find: 'logger: baseLogger,', replace: 'logger: true,' }],
    expect: 'logs through the redacting serializer, not the pino default',
  },
  {
    id: 'A1.26a',
    what: 'o `.env` carregado com `quiet: false`',
    pkg: 'api',
    test: 'tests/config/load-env-file.test.ts',
    file: 'apps/api/src/config/load-env-file.ts',
    edits: [{ find: 'config({ quiet: true });', replace: 'config({ quiet: false });' }],
    expect: 'o carregamento do .env não escreve nada',
  },
  {
    id: 'A1.26b',
    what: 'o `env.ts` de volta ao `dotenv/config`',
    pkg: 'api',
    test: 'tests/config/load-env-file.test.ts',
    file: 'apps/api/src/config/env.ts',
    edits: [{ find: "import './load-env-file';", replace: "import 'dotenv/config';" }],
    expect: 'só o carregador importa o dotenv',
  },
  {
    id: 'A1.27',
    what: 'um campo a mais no contexto do evento da etapa 7.5',
    pkg: 'api',
    test: 'tests/security/pii-in-logs.test.ts',
    file: 'apps/api/src/services/pipeline.service.ts',
    edits: [
      {
        find: lines('        failed: newsletter.failed,', '      });'),
        replace: lines('        failed: newsletter.failed,', '        recipients: newsletter.total,', '      });'),
      },
    ],
    expect: 'logs counts for the newsletter stage, never a recipient',
  },
  {
    id: 'A1.31',
    what: "um literal `'unmatched'` solto em `plugins/observability.ts`",
    pkg: 'api',
    test: 'tests/utils/request-route.test.ts',
    file: 'apps/api/src/plugins/observability.ts',
    edits: [
      {
        find: 'const route = routePatternOf(request);',
        replace: "const route = routePatternOf(request) ?? 'unmatched';",
      },
    ],
    expect: 'nenhum outro arquivo de src/ escreve o literal do balde',
  },
  // ── Fase 3 — a taxonomia ─────────────────────────────────────────────────
  {
    id: 'A1.04a',
    what: 'um `code` novo no tuple sem quem o lance',
    pkg: 'api',
    test: 'tests/utils/error-taxonomy.test.ts',
    file: 'apps/api/src/utils/errors.ts',
    edits: [
      {
        find: lines("  'INTERNAL',", '] as const;'),
        replace: lines("  'INTERNAL',", "  'GUARD_MUTATION_CODE',", '] as const;'),
      },
    ],
    expect: 'carries no code that nothing throws',
  },
  {
    id: 'A1.04b',
    what: 'um `code` montado com template',
    pkg: 'api',
    test: 'tests/utils/error-taxonomy.test.ts',
    file: 'apps/api/src/utils/job-secret.ts',
    edits: [{ find: "code: 'JOB_SECRET_INVALID',", replace: "code: `JOB_SECRET_${'INVALID'}`," }],
    expect: 'finds no interpolated or computed code',
  },
  // ── Fase 4 — o ErrorEvent ────────────────────────────────────────────────
  {
    id: 'A1.05a',
    what: '`recordError` virando `async`',
    pkg: 'api',
    test: 'tests/services/error-event.test.ts',
    file: 'apps/api/src/services/error-event.service.ts',
    edits: [
      {
        find: 'export function recordError(input: RecordErrorInput, now: Date = new Date()): void {',
        replace:
          'export async function recordError(input: RecordErrorInput, now: Date = new Date()): Promise<void> {',
      },
    ],
    expect: 'é síncrona',
  },
  {
    id: 'A1.05b',
    what: 'um `code:` interpolado num call site',
    pkg: 'api',
    test: 'tests/services/error-event.test.ts',
    file: 'apps/api/src/services/client-error.service.ts',
    edits: [{ find: 'code: CLIENT_ERROR_CODE,', replace: 'code: `${CLIENT_ERROR_CODE}`,' }],
    expect: 'é literal ou constante nomeada',
  },
  {
    id: 'A1.08',
    what: '`ERROR_EVENT_RETENTION_DAYS = 15`',
    pkg: 'api',
    test: 'tests/docs/retention-drift.test.ts',
    file: 'apps/api/src/services/error-event.service.ts',
    edits: [
      { find: 'export const ERROR_EVENT_RETENTION_DAYS = 14;', replace: 'export const ERROR_EVENT_RETENTION_DAYS = 15;' },
    ],
    expect: 'a retenção escrita em prosa bate com as constantes da etapa 8',
  },
  {
    id: 'A1.09a',
    what: 'um `model` novo no schema sem SQL',
    pkg: 'api',
    test: 'tests/build/migrations.test.ts',
    file: 'packages/database/prisma/schema.prisma',
    edits: [
      {
        find: lines('  seconds Int      @default(0)', '', '  updatedAt DateTime @updatedAt', '}'),
        replace: lines(
          '  seconds Int      @default(0)',
          '',
          '  updatedAt DateTime @updatedAt',
          '}',
          '',
          'model GuardMutation {',
          '  id String @id',
          '}',
        ),
      },
    ],
    expect: 'cria uma tabela para cada model do schema',
  },
  {
    id: 'A1.09b',
    what: 'uma coluna tirada do schema sem `DROP COLUMN`',
    pkg: 'api',
    test: 'tests/build/migrations.test.ts',
    file: 'packages/database/prisma/schema.prisma',
    edits: [
      {
        find: lines(
          '  /// Acumulado do dia. Cabe em `Int` com folga: o máximo é 86.400.',
          '  seconds Int      @default(0)',
          '',
        ),
        replace: '',
      },
    ],
    expect: 'cada model tem no SQL exatamente as colunas que declara',
  },
  {
    id: 'A1.10',
    what: 'um `model` ausente do `packages/database/CLAUDE.md`',
    pkg: 'api',
    test: 'tests/docs/schema-docs-drift.test.ts',
    file: 'packages/database/CLAUDE.md',
    dropLine: '- DailyUptime → Segundos em que a API esteve de pé',
    expect: 'lista todo model do schema na seção Models',
  },
  // ── Fase 2 — o pipeline visível ──────────────────────────────────────────
  {
    id: 'A1.11',
    what: 'a chamada `requireAdmin(request);` fora do `preHandler` do prefixo',
    pkg: 'api',
    test: 'tests/security/authorization-matrix.test.ts',
    file: 'apps/api/src/routes/admin/index.ts',
    edits: [{ find: 'requireAdmin(request);', replace: '' }],
    expect: 'GET /api/admin/errors rejects a non-admin session',
  },
  {
    id: 'A1.39',
    what: 'um spec de smoke novo sem fluxo declarado (a guarda da Fase 2 sobre os fluxos)',
    pkg: 'web',
    test: 'tests/lib/e2e-flows.test.ts',
    file: 'apps/web/e2e/guard-mutation.spec.ts',
    create: "// Arquivo criado pelo scripts/guard-mutations.mjs; é apagado ao fim.\nexport {};\n",
    expect: 'declares exactly one flow per spec file',
  },
  // ── Fase 5 — as telas ────────────────────────────────────────────────────
  {
    id: 'A1.12',
    what: "`'/admin/errors'` → `'/admin/error'` num `proxyToApi`",
    pkg: 'api',
    test: 'tests/security/bff-route-seam.test.ts',
    file: 'apps/web/app/api/admin/errors/route.ts',
    edits: [{ find: "'/admin/errors'", replace: "'/admin/error'" }],
    expect: 'every path the BFF forwards is a route the API registers',
  },
  {
    id: 'A1.13',
    what: "tirar o `requireRole: 'ADMIN'` da rota das fontes",
    pkg: 'web',
    test: 'tests/lib/admin-surface.test.ts',
    file: 'apps/web/app/api/admin/sources/route.ts',
    edits: [{ find: ", { requireRole: 'ADMIN' }", replace: '' }],
    expect: 'proxies every handler with requireRole ADMIN',
  },
  {
    id: 'A1.14',
    what: 'tirar `admin-security` do `ALL_ROUTES` do `capture-admin.mjs`',
    pkg: 'web',
    test: 'tests/lib/hand-written-lists.test.ts',
    file: 'apps/web/scripts/capture-admin.mjs',
    dropLine: "{ slug: 'admin-security', url: '/pt-BR/admin/security' },",
    expect: 'has a capture route for every admin page',
  },
  {
    id: 'A1.28',
    what: 'uma ação nova em `AUDIT_ACTIONS` sem quem a grave',
    pkg: 'api',
    test: 'tests/services/audit.service.test.ts',
    file: 'apps/api/src/services/audit.service.ts',
    edits: [
      {
        find: lines("  'news.deleted',", '] as const;'),
        replace: lines("  'news.deleted',", "  'news.restored',", '] as const;'),
      },
    ],
    expect: 'todo membro do tuple tem quem o grave',
  },
  {
    id: 'A1.30',
    what: 'tirar o `app.register(uptimeHeartbeatPlugin)` do `server.ts`',
    pkg: 'api',
    test: 'tests/services/uptime.service.test.ts',
    file: 'apps/api/src/server.ts',
    edits: [{ find: 'await app.register(uptimeHeartbeatPlugin);', replace: '' }],
    expect: '`server.ts` registra o `uptimeHeartbeatPlugin`',
  },
  {
    id: 'A1.36',
    what: 'o web escrevendo outro nome de cabeçalho de ator (a costura do `x-actor-id`, 5b)',
    pkg: 'api',
    test: 'tests/routes/jobs.test.ts',
    file: 'apps/web/app/api/admin/run-pipeline/route.ts',
    edits: [{ find: "'x-actor-id': session.user.id,", replace: "'x-actor': session.user.id," }],
    expect: 'writes the same header name the API reads',
  },
  // ── Fase 7a — o BFF ──────────────────────────────────────────────────────
  {
    id: 'A1.15',
    what: 'tirar o `logServerError` de um `catch` de `route.ts`',
    pkg: 'web',
    test: 'tests/lib/bff-error-log.test.ts',
    file: 'apps/web/app/api/events/route.ts',
    edits: [{ find: "logServerError('bff.events', error);", replace: '' }],
    expect: 'logs from every catch outside the written exceptions',
  },
  {
    id: 'A1.34',
    what: 'uma chamada a `signAuthJwt` num redator, que não é signatário',
    pkg: 'web',
    test: 'tests/lib/trust-boundary.test.ts',
    file: 'apps/web/lib/log-server-error.ts',
    edits: [
      {
        find: 'export const MAX_MESSAGE_CHARS = 500;',
        replace: lines(
          'export const MAX_MESSAGE_CHARS = 500;',
          "export const guardMutation = () => signAuthJwt({ sub: 'guard', email: 'guard@example.com' });",
        ),
      },
    ],
    expect: 'lets only the signers sign',
  },
  {
    id: 'A1.35',
    what: 'tirar o prazo do `fetch` do BFF de eventos',
    pkg: 'web',
    test: 'tests/lib/bff-seam.test.ts',
    file: 'apps/web/app/api/events/route.ts',
    edits: [{ find: lines('      signal: AbortSignal.timeout(API_TIMEOUT_MS),', ''), replace: '' }],
    expect: 'declares a timeout on every network fetch',
  },
  // ── Fase 8 — o desfecho ──────────────────────────────────────────────────
  {
    id: 'A1.06',
    what: 'apagar o `degradedBy.push(5.5)` do aviso do portão de entrada',
    pkg: 'api',
    test: 'tests/services/run-outcome-wiring.test.ts',
    file: 'apps/api/src/services/pipeline.service.ts',
    edits: [{ find: 'degradedBy.push(5.5);', replace: '' }],
    expect: 'stage 5.5',
  },
  {
    id: 'A1.07',
    what: 'tirar a linha `6.5 ·` do diagrama de sequência',
    pkg: 'api',
    test: 'tests/docs/diagram-drift.test.ts',
    file: 'docs/diagrams/pipeline-sequence.mermaid',
    dropLine: 'API->>API: 6.5 ·',
    expect: 'pipeline-sequence.mermaid desenha toda etapa que o pipeline anuncia',
  },
  // ── Fase 11 — a saúde por fonte ──────────────────────────────────────────
  {
    id: 'A1.29',
    what: 'a escrita de `recordSourceHealth` virando um laço de `upsert` fora da transação',
    pkg: 'api',
    test: 'tests/services/source-health.test.ts',
    file: 'apps/api/src/services/source-health.service.ts',
    edits: [
      {
        find: lines(
          '  await prisma.$transaction([',
          '    prisma.sourceHealth.deleteMany({ where: { day } }),',
          '    prisma.sourceHealth.createMany({ data: rows }),',
          '  ]);',
        ),
        replace: lines(
          '  for (const row of rows) {',
          '    await prisma.sourceHealth.upsert({',
          '      where: { source_day: { source: row.source, day } },',
          '      create: row,',
          '      update: row,',
          '    });',
          '  }',
        ),
      },
    ],
    expect: 'is one Prisma transaction in the source, not a loop',
  },
  // ── Fase 6 — as invariantes ──────────────────────────────────────────────
  {
    id: 'A1.16',
    what: 'um `findMany` sem `select` numa invariante',
    pkg: 'api',
    test: 'tests/services/invariants.service.test.ts',
    file: 'apps/api/src/services/invariants.service.ts',
    edits: [
      {
        find: lines('          where: { date: { gte: since } },', '          select: { date: true },', ''),
        replace: lines('          where: { date: { gte: since } },', ''),
      },
    ],
    expect: 'is an aggregate, a count, or a one-column select — never a row',
  },
  {
    id: 'A1.33',
    what: 'tirar a seção `### GET /api/admin/invariants` da `docs/api.md`',
    pkg: 'api',
    test: 'tests/routes/api-docs-drift.test.ts',
    file: 'docs/api.md',
    dropLine: '### GET /api/admin/invariants',
    expect: 'documents every registered route',
  },
  // ── Fase 7c — a ingestão do erro do cliente ──────────────────────────────
  {
    id: 'A1.17',
    what: 'tirar um padrão de `WEB_ROUTE_PATTERNS`',
    pkg: 'api',
    test: 'tests/utils/web-route.test.ts',
    file: 'apps/api/src/utils/web-route.ts',
    dropLine: "  '/[locale]/admin/security',",
    expect: 'has exactly one pattern per page.tsx',
  },
  {
    id: 'A1.18',
    // Um nome que ninguém declarou. A primeira versão trocava pelo
    // `errorResponseSchema`, e a guarda passou — com razão: ele TEM contrato
    // (`utils/schemas.ts`). O limite que isso mostrou é da guarda, e fica
    // escrito: ela identifica o schema pelo **nome**, e há três
    // `errorResponseSchema` em `src/` (um só asserido; hoje os três são 4xx,
    // fora do alcance dela).
    what: 'uma resposta `202` sem contrato declarado',
    pkg: 'api',
    test: 'tests/routes/shared-type-contract.test.ts',
    file: 'apps/api/src/routes/errors/index.ts',
    edits: [{ find: '202: clientErrorAcceptedSchema,', replace: '202: guardMutationAcceptedSchema,' }],
    expect: 'declares a shared-type contract for every success response',
  },
  {
    id: 'A1.32',
    what: '`max: 10` → `max: 1000` no balde do relato do cliente',
    pkg: 'api',
    test: 'tests/security/client-error-ingest.test.ts',
    file: 'apps/api/src/routes/errors/index.ts',
    edits: [{ find: 'max: 10,', replace: 'max: 1000,' }],
    expect: 'keeps the declared ceiling at the number the comment reasons about',
  },
  {
    id: 'A1.38',
    what: 'o BFF anônimo do relato importando quem resolve identidade',
    pkg: 'web',
    test: 'tests/routes/client-error-api.test.ts',
    file: 'apps/web/app/api/errors/client/route.ts',
    edits: [
      {
        find: "import { NextResponse } from 'next/server';",
        replace: lines("import { NextResponse } from 'next/server';", "import { getServerSession } from 'next-auth';"),
      },
    ],
    expect: 'does not import anything that resolves an identity',
  },
  // ── Fase 7b — os boundaries ──────────────────────────────────────────────
  {
    id: 'A1.24',
    what: 'um `error.tsx` que não desenha pela casca `error-state`',
    pkg: 'web',
    test: 'tests/lib/state-matrix.test.ts',
    file: 'apps/web/app/[locale]/news/error.tsx',
    edits: [{ find: '<ErrorState', replace: '<section' }],
    expect: 'todo boundary de erro desenha pela casca única',
  },
  {
    id: 'A1.37',
    what: 'a casca do boundary com `h2` em vez de `h1`',
    pkg: 'web',
    test: 'tests/components/a11y-guards.test.tsx',
    file: 'apps/web/components/errors/error-state.tsx',
    edits: [
      { find: '<h1', replace: '<h2' },
      { find: '</h1>', replace: '</h2>' },
    ],
    expect: 'o boundary de erro é o `h1` da tela',
  },
  // ── Fase 9 — os portões ──────────────────────────────────────────────────
  {
    id: 'A1.19',
    what: 'um check novo em `OUTPUT_GUARD_CHECKS` sem rótulo no web',
    pkg: 'web',
    test: 'tests/lib/gate-checks.test.ts',
    file: 'apps/api/src/providers/ai/output-guard.ts',
    edits: [
      {
        find: lines("  'instruction-text',", '] as const;'),
        replace: lines("  'instruction-text',", "  'guard-mutation',", '] as const;'),
      },
    ],
    expect: 'labels every check the API can write',
  },
  {
    id: 'A1.20',
    what: '`copied-url` voltando a aviso',
    pkg: 'api',
    test: 'tests/providers/output-guard.test.ts',
    file: 'apps/api/src/providers/ai/output-guard.ts',
    edits: [
      {
        find: lines('    security.push({', "      check: material.includes(url) ? 'copied-url' : 'unanchored-url',"),
        replace: lines(
          '    (material.includes(url) ? warnings : security).push({',
          "      check: material.includes(url) ? 'copied-url' : 'unanchored-url',",
        ),
      },
    ],
    expect: 'never warns about a URL — every URL in the output is a block',
  },
  {
    id: 'A1.21',
    what: 'o guarda aceitando URL cujo host está no material',
    pkg: 'api',
    test: 'tests/security/prompt-injection.test.ts',
    file: 'apps/api/src/providers/ai/output-guard.ts',
    edits: [
      {
        find: lines('    const host = hostOf(url);', ''),
        replace: lines('    const host = hostOf(url);', '    if (material.includes(host)) continue;', ''),
      },
    ],
    expect: 'the output guard blocks it as security — copied-url, because the link came from the material',
  },
  // ── Fora da linha das fases, no plano (#231, #233) ───────────────────────
  {
    id: 'A1.22',
    what: 'tirar o `STATIC_NOW` do `i18n/request.ts`',
    pkg: 'web',
    test: 'tests/lib/isr-determinism.test.ts',
    file: 'apps/web/i18n/request.ts',
    edits: [{ find: 'now: STATIC_NOW,', replace: 'now: new Date(),' }],
    expect: 'a configuração da requisição devolve o pino',
  },
  {
    id: 'A1.23',
    what: '`.catch(() => [])` no `news-sitemap.xml`',
    pkg: 'web',
    test: 'tests/lib/api-failure.test.ts',
    file: 'apps/web/app/news-sitemap.xml/route.ts',
    edits: [
      {
        find: "nullUnlessPublishing(logged('news', collectNews(since))),",
        replace: "logged('news', collectNews(since)).catch(() => []),",
      },
    ],
    expect: 'nada que a ISR guarda responde a uma falha com valor vazio',
  },
  // ── Fase 12 — a própria cobertura ────────────────────────────────────────
  {
    id: 'A1.40',
    what: 'uma suíte nova que lê fonte, sem mutação nem motivo',
    pkg: 'api',
    test: 'tests/build/guard-mutations.test.ts',
    file: 'apps/api/tests/build/guard-mutation-unregistered.test.ts',
    create: lines(
      "import { readFileSync } from 'node:fs';",
      "import { it, expect } from 'vitest';",
      '',
      "// Criado pelo scripts/guard-mutations.mjs (A1.40); é apagado ao fim.",
      "it('reads a source file', () => expect(readFileSync(__filename, 'utf8')).toBeTruthy());",
      '',
    ),
    expect: 'registers every source-reading suite as a mutation or a written exclusion',
  },
  {
    id: 'A1.41',
    what: 'o passo que recusa exceção de advisory órfã some do CI (A6.02)',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/ci.yml',
    dropLine: 'run: node scripts/audit-orphans.mjs',
    expect: 'o job de audit recusa exceção órfã',
  },
  {
    id: 'A1.42',
    what: 'o 5xx do `AppError` volta a pôr a própria frase no fio (A3.17)',
    pkg: 'api',
    test: 'tests/plugins/error-handler.test.ts',
    file: 'apps/api/src/app.ts',
    edits: [{ find: 'if (error.statusCode >= 500) {', replace: 'if (error.statusCode >= 600) {' }],
    expect: 'answers an AppError of 500 with the documented 500 contract',
  },
  {
    id: 'A1.43',
    what: 'o enterro volta a olhar só o run de hoje (M7a — o cadáver de 03/09)',
    pkg: 'api',
    test: 'tests/services/pipeline.test.ts',
    file: 'apps/api/src/services/pipeline.service.ts',
    edits: [{ find: 'for (const run of dead) await buryDeadRun(run);', replace: 'void dead;' }],
    expect: 'buries a dead run from a previous day before the day is checked',
  },
  {
    id: 'A1.44',
    what: 'o Prisma de volta ao `errorFormat` padrão, com o quadro de código na mensagem (M5)',
    pkg: 'api',
    test: 'tests/security/secrets-in-logs.test.ts',
    file: 'packages/database/src/index.ts',
    edits: [{ find: "new PrismaClient({ errorFormat: 'minimal' })", replace: 'new PrismaClient()' }],
    expect: 'builds the shared PrismaClient with errorFormat minimal',
  },
  {
    id: 'A1.45',
    what: 'uma linha semeada de `ErrorEvent` que o produto deixaria em `debug` (M5)',
    pkg: 'api',
    test: 'tests/services/seed-error-events.test.ts',
    file: 'packages/database/prisma/seed.ts',
    edits: [
      {
        find: lines("      category: 'authorization',", '      count: 4,'),
        replace: lines("      category: 'validation',", '      count: 4,'),
      },
    ],
    expect: 'never one that stays in debug',
  },
  {
    id: 'A1.46',
    what: 'uma tabela do admin sem nome acessível (A5.13)',
    pkg: 'web',
    test: 'tests/components/a11y-guards.test.tsx',
    file: 'apps/web/components/dashboard/golden-signals.tsx',
    edits: [{ find: " aria-label={t('signals.routesTitle')}", replace: '' }],
    expect: 'toda tabela tem nome acessível',
  },
  {
    id: 'A1.47',
    what: 'uma cor da tela de crash que não é o token resolvido (A5.12)',
    pkg: 'web',
    test: 'tests/lib/state-matrix.test.ts',
    file: 'apps/web/app/global-error.tsx',
    edits: [{ find: "    bg: '#0f1113',", replace: "    bg: '#000000'," }],
    expect: 'a tela de crash pinta com os tokens',
  },
  {
    id: 'A1.48',
    what: 'o flush de desligamento do ErrorEvent desiste calado (A3.05)',
    pkg: 'api',
    test: 'tests/services/error-event.test.ts',
    file: 'apps/api/src/services/error-event.service.ts',
    edits: [
      {
        find: lines('  if (timedOut) {', '    baseLogger.warn(', '      { fingerprints, occurrences, timeoutMs },'),
        replace: lines('  if (timedOut && false) {', '    baseLogger.warn(', '      { fingerprints, occurrences, timeoutMs },'),
      },
    ],
    expect: 'a desistência diz quanto ficou para trás',
  },
  {
    id: 'A1.49',
    what: 'o crédito de desligamento do uptime desiste calado (A3.05)',
    pkg: 'api',
    test: 'tests/services/uptime.service.test.ts',
    file: 'apps/api/src/services/uptime.service.ts',
    edits: [
      {
        find: lines('  if (timedOut) {', '    baseLogger.warn(', '      { uncreditedSeconds, timeoutMs },'),
        replace: lines('  if (timedOut && false) {', '    baseLogger.warn(', '      { uncreditedSeconds, timeoutMs },'),
      },
    ],
    expect: 'a desistência diz quantos segundos ficaram sem crédito',
  },
  {
    id: 'A1.50',
    what: 'a ESPN perde o fuso corrigido do pubDate (M4)',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/config/rss-sources.ts',
    edits: [{ find: ", category: Category.SPORTS, pubDateZone: '-03:00' },", replace: ', category: Category.SPORTS },' }],
    expect: 'a ESPN tem o dela',
  },
  {
    id: 'A1.51',
    what: 'o provider de RSS ignora o fuso configurado (M4)',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [
      {
        find: 'publishedAt: parsePubDate(item.pubDate, source.pubDateZone),',
        replace: 'publishedAt: parsePubDate(item.pubDate, undefined),',
      },
    ],
    expect: 'lê a hora de parede no fuso declarado pela configuração',
  },
  {
    id: 'A1.52',
    what: 'a NewsData com todas as categorias recusadas volta vazia de novo (A4.13)',
    pkg: 'api',
    test: 'tests/providers/newsdata.provider.test.ts',
    file: 'apps/api/src/providers/news/newsdata.provider.ts',
    edits: [
      {
        find: "if (results.length > 0 && results.every((result) => result.status === 'rejected')) {",
        replace: "if (false && results.every((result) => result.status === 'rejected')) {",
      },
    ],
    expect: 'a refused key is not an empty harvest',
  },
  {
    id: 'A1.53',
    what: 'o evento da etapa 8 volta a esconder a notícia dentro do total (A4.07)',
    pkg: 'api',
    test: 'tests/services/pipeline.test.ts',
    file: 'apps/api/src/services/pipeline.service.ts',
    dropLine: '        news: deletedNews.count,',
    expect: 'names every purged table in the cleanup event',
  },
  // ── As premissas das quatro advisories do fastify aceitas em 01/10/2026 ──
  {
    id: 'A1.54',
    what: 'uma rota passa a declarar schema de headers (GHSA-9q9j-q6p8-xq58)',
    pkg: 'api',
    test: 'tests/security/fastify-advisory-premises.test.ts',
    file: 'apps/api/src/routes/account/index.ts',
    edits: [
      {
        find: '{ schema: { response: { 200: preferencesResponseSchema } } },',
        replace: '{ schema: { headers: preferencesResponseSchema, response: { 200: preferencesResponseSchema } } },',
      },
    ],
    expect: 'no route declares a headers schema',
  },
  {
    id: 'A1.55',
    what: 'uma rota passa a declarar um pedaço do schema como booleano (GHSA-hwr6-493r-vm6h)',
    pkg: 'api',
    test: 'tests/security/fastify-advisory-premises.test.ts',
    file: 'apps/api/src/routes/account/index.ts',
    edits: [
      {
        find: '{ schema: { response: { 200: preferencesResponseSchema } } },',
        replace: '{ schema: { body: false, response: { 200: preferencesResponseSchema } } },',
      },
    ],
    expect: 'no route schema part is a boolean schema',
  },
  {
    id: 'A1.56',
    what: 'um segundo not-found handler, dentro de um plugin (GHSA-p68q-wchp-6fh7)',
    pkg: 'api',
    test: 'tests/security/fastify-advisory-premises.test.ts',
    file: 'apps/api/src/routes/admin/audit.ts',
    append:
      '\nexport const segundoNotFound = (a: FastifyInstance) => a.setNotFoundHandler((_q, r) => r.send({}));\n',
    expect: 'one not-found handler, at the root, with no options',
  },
  {
    id: 'A1.57',
    what: 'um schema `$async` aparece no src (GHSA-667r-xxjv-c9mm)',
    pkg: 'api',
    test: 'tests/security/fastify-advisory-premises.test.ts',
    file: 'apps/api/src/routes/admin/audit.ts',
    append: "\nexport const esquemaAssincrono = { $async: true, type: 'object' };\n",
    expect: 'no `$async` schema anywhere in src',
  },
  {
    id: 'A1.58',
    what: 'a validação deixa de passar pelo compilador do Zod (GHSA-667r-xxjv-c9mm)',
    pkg: 'api',
    test: 'tests/security/fastify-advisory-premises.test.ts',
    file: 'apps/api/src/app.ts',
    dropLine: '  app.setValidatorCompiler(validatorCompiler);',
    expect: 'validation goes through the zod compiler',
  },
  {
    id: 'A1.59',
    what: 'o `prefetch` volta a engolir a falha onde o resultado é publicado (A7.16)',
    pkg: 'web',
    test: 'tests/lib/api-failure.test.ts',
    file: 'apps/web/lib/api.ts',
    edits: [
      {
        find: lines('    if (process.env.VERCEL) throw error;', '    return undefined;'),
        replace: '    return undefined;',
      },
    ],
    expect: 'relança onde o resultado é publicado — a revalidação mantém a última página boa',
  },
  // ── As horas do Render (01/10/2026) ──────────────────────────────────────
  {
    id: 'A1.60',
    what: 'a `/news` volta ao `revalidate` de uma hora',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/app/[locale]/news/page.tsx',
    edits: [{ find: 'export const revalidate = 86400;', replace: 'export const revalidate = 3600;' }],
    expect: 'declares every revalidate under app/ as at least one day',
  },
  {
    id: 'A1.61',
    what: 'a porta dos crons volta a aceitar `Bearer undefined`',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/lib/cron-auth.ts',
    dropLine: '  if (!secret) return false;',
    expect: 'returns 401 when CRON_SECRET is not configured',
  },
  {
    id: 'A1.62',
    // Até o 13.12 esta mutação tirava a "segunda invalidação" em processo — que
    // nunca foi uma segunda invalidação: o Next aplica a tag anotada num route
    // handler só quando ele retorna. Hoje a invalidação do `SUCCESS` vai pela
    // rota irmã, e a forma errada é voltar a anotá-la aqui.
    what: 'o cron volta a anotar a invalidação do `SUCCESS` na própria invocação, sem pedir as páginas',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: lines(
          "      if (settled === 'SUCCESS') pages = await refresh();",
          '      else revalidateDailyContent();',
        ),
        replace: '      revalidateDailyContent();',
      },
    ],
    expect: 'revalidates again when the run closes in SUCCESS',
  },
  {
    id: 'A1.63',
    what: 'o cron deixa de repetir o disparo que a borda do Render recusou',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: "      if (!REFUSED.has(response.status) || attempt === PIPELINE_TRIGGER_ATTEMPTS) break;",
        replace: '      break;',
      },
    ],
    expect: 'triggers again when the edge refuses the trigger with 429',
  },
  {
    id: 'A1.64',
    what: 'o cron volta a ignorar o run do dia que o cron interno da API disparou',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: "    } else if (data.outcome === 'already-succeeded-today') {",
        replace: "    } else if (data.outcome === ('never' as string)) {",
      },
    ],
    expect: 'revalidates once when the run of the day already succeeded without us',
  },
  {
    id: 'A1.65',
    what: 'a 404 raiz volta a embrulhar a página no provider com o dicionário inteiro',
    pkg: 'web',
    test: 'tests/lib/isr-determinism.test.ts',
    file: 'apps/web/app/not-found.tsx',
    edits: [
      {
        find: '        <ThemeInit />\n',
        replace:
          '        <ThemeInit />\n        <NextIntlClientProvider locale={locale} messages={{}} />\n',
      },
    ],
    expect: 'só o layout de idioma renderiza o `NextIntlClientProvider`',
  },
  {
    id: 'A1.66',
    what: 'o fetchApi do servidor volta ao prazo de 8 s, abaixo da acordada do Render',
    pkg: 'web',
    test: 'tests/lib/api-retry.test.ts',
    file: 'apps/web/lib/api.ts',
    edits: [
      {
        find: 'AbortSignal.timeout(fetchApiDeadlineMs())',
        replace: 'AbortSignal.timeout(API_TIMEOUT_MS)',
      },
    ],
    expect: 'passes the render deadline to the request',
  },
  {
    id: 'A1.67',
    what: '`briefing.one_per_day` volta a dizer só "5 de 7", sem os dias que faltam',
    pkg: 'api',
    test: 'tests/services/invariants.service.test.ts',
    file: 'apps/api/src/services/invariants.service.ts',
    edits: [
      {
        find: lines(
          '        ok: present.size === RECENT_DAYS,',
          "        ...(missing.length > 0 ? { detail: missing.join(', ') } : {}),",
          '',
        ),
        replace: lines('        ok: present.size === RECENT_DAYS,', ''),
      },
    ],
    expect: 'names the days without a briefing',
  },
  // ── As páginas do dia, pedidas pelo cron (13.12, 07/10/2026) ─────────────
  {
    id: 'A1.68',
    what: 'o cron pede as páginas do dia sem ter invalidado antes — lê o documento velho em `HIT`',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: '    invalidation = await revalidateOnSite(patterns, deadline);',
        replace: '    invalidation = 200;',
      },
    ],
    expect: 'invalidates through the sibling route first, then requests every page of the day',
  },
  {
    id: 'A1.69',
    what: 'a página que voltou sem o run do dia não é invalidada de novo — a regeneração que falhou consumiu a invalidação',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: '    patterns = patternsOf(pages.filter((page) => !last.get(page.url)?.fresh));',
        replace: '    patterns = [];',
      },
    ],
    expect: 'invalidates again only the path of a page that came back without the run of the day',
  },
  {
    id: 'A1.70',
    what: 'o cron desiste das páginas sem deixar a invalidação de antes para o próximo visitante',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    dropLine: '    revalidateDailyContent(patternsOf(stalePages));',
    expect: 'gives up after the last round, leaves only the stale path invalidated',
  },
  {
    id: 'A1.71',
    what: 'a marca da `/news` passa a aceitar a data do veículo — uma matéria publicada hoje e coletada ontem',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/lib/daily-revalidation.ts',
    edits: [{ find: 'String.raw`createdAt', replace: 'String.raw`[a-zA-Z]+At' }],
    expect: 'recognizes a news item collected by the run of the day on /news',
  },
  // ── O batimento de fora e o turbo.json (13a, 07/10/2026) ─────────────────
  {
    id: 'A1.72',
    what: 'o batimento aceita o briefing de qualquer dia — o 01/09 passaria verde',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [{ find: '  } else if (newest === today) {', replace: '  } else if (newest !== null) {' }],
    expect: 'fails when the newest briefing is from the day before',
  },
  {
    id: 'A1.73',
    what: 'a Home de um idioma passa com o link do briefing do outro — o 07/10 tinha uma fresca e outra velha',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [
      {
        find: 'home.body.includes(`/${locale}/article/${today}`)',
        replace: 'home.body.includes(`/article/${today}`)',
      },
    ],
    expect: 'does not take the link of the other language',
  },
  {
    id: 'A1.74',
    what: 'a suspensão do Render vira um erro qualquer — a ação certa (o Billing) some do e-mail',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [
      {
        find: "  if (probe.status === 503 && /suspend/i.test(probe.headers['x-render-routing'] ?? '')) {",
        replace: '  if (probe.status === 0) {',
      },
    ],
    expect: 'names a Render suspension apart from any other failure',
  },
  {
    id: 'A1.75',
    what: 'o batimento cai dentro da hora em que o cron da Vercel pode disparar',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: '.github/workflows/heartbeat.yml',
    edits: [{ find: "    - cron: '40 12 * * *'", replace: "    - cron: '40 11 * * *'" }],
    expect: 'runs once a day, after the whole hour',
  },
  {
    id: 'A1.76',
    what: 'os segredos do web vão para a chave de cache do Turbo em vez de atravessar',
    pkg: 'api',
    test: 'tests/build/turbo-env.test.ts',
    file: 'turbo.json',
    edits: [{ find: '  "globalPassThroughEnv": [', replace: '  "globalEnv": [' }],
    expect: 'keeps every secret out of the cache key',
  },
  {
    id: 'A1.77',
    what: 'a entrada do ensaio existe no disparo manual e não chega ao script — o ensaio fica verde e não prova nada',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: '.github/workflows/heartbeat.yml',
    dropLine: '          HEARTBEAT_REHEARSAL: ${{ inputs.rehearse_failure }}',
    expect: 'offers the rehearsal only on the manual trigger, and wires it to the script',
  },
  {
    id: 'A1.78',
    what: 'o disparo manual sem marcar (que manda "false") vira ensaio e reprova',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [
      {
        find: "{ rehearsal: deps.env.HEARTBEAT_REHEARSAL === 'true' }",
        replace: '{ rehearsal: Boolean(deps.env.HEARTBEAT_REHEARSAL) }',
      },
    ],
    expect: 'exits 1 in a rehearsal on a good day',
  },
  // ── Fase 13, 13b: o denominador honesto (§23) ────────────────────────────
  {
    id: 'A1.79',
    what: 'um segundo 750 em src/ — o arco volta a ter dois denominadores',
    pkg: 'api',
    test: 'tests/services/plan-hours.service.test.ts',
    file: 'apps/api/src/services/saturation.service.ts',
    edits: [{ find: '      limitHours: RENDER_FREE_PLAN_HOURS,', replace: '      limitHours: 750,' }],
    expect: 'o único `750` numérico de `src/`',
  },
  {
    id: 'A1.80',
    what: 'a leitura do Billing abaixo das horas desta API é gravada — os outros serviços ficam negativos',
    pkg: 'api',
    test: 'tests/services/plan-hours.service.test.ts',
    file: 'apps/api/src/services/plan-hours.service.ts',
    edits: [{ find: '  if (input.workspaceHours < apiHours) {', replace: '  if (input.workspaceHours < 0) {' }],
    expect: 'recusa uma leitura menor que o que esta API já registrou',
  },
  {
    id: 'A1.81',
    what: 'um arquivo fora do audit.service escreve no AuditEvent por baixo — uma action que a guarda do literal não vê',
    pkg: 'api',
    test: 'tests/services/audit.service.test.ts',
    file: 'apps/api/src/services/plan-hours.service.ts',
    append: '\nexport const writeUnderneath = () => prisma.auditEvent.create;\n',
    expect: 'nenhum arquivo fora do `audit.service` escreve no `AuditEvent`',
  },
  {
    id: 'A1.82',
    what: 'a tela divide pelo 750 escrito à mão — um segundo denominador do lado do web',
    pkg: 'web',
    test: 'tests/lib/observability-helpers.test.ts',
    file: 'apps/web/lib/saturation.ts',
    edits: [
      {
        find: '    ratio: plan.limitHours > 0 ? totalHoursNow / plan.limitHours : 0,',
        replace: '    ratio: totalHoursNow / 750,',
      },
    ],
    expect: 'nenhum `750` numérico em `lib/`',
  },
  {
    id: 'A1.83',
    what: 'com a leitura, a projeção esquece o ritmo dos outros serviços — o arco de setembro outra vez',
    pkg: 'web',
    test: 'tests/lib/observability-helpers.test.ts',
    file: 'apps/web/lib/saturation.ts',
    edits: [
      {
        find: '  const rate = workspace ? apiRate + (workspace.otherRate ?? 0) : apiRate;',
        replace: '  const rate = apiRate;',
      },
    ],
    expect: 'soma os dois ritmos',
  },
  {
    id: 'A1.84',
    what: 'a resposta da API de produção sem o campo (armadilha 37) chega à tela como undefined',
    pkg: 'web',
    test: 'tests/lib/observability-helpers.test.ts',
    file: 'apps/web/lib/saturation.ts',
    edits: [
      {
        find: '  return legacy.workspaceReading ?? null;',
        replace: '  return legacy.workspaceReading as PlanHoursReading | null;',
      },
    ],
    expect: 'a resposta sem o campo',
  },
  {
    id: 'A1.85',
    what: 'o gatilho do 13.9 conta o dia de hoje, parcial — uma manhã cheia vira "robô"',
    pkg: 'web',
    test: 'tests/lib/observability-helpers.test.ts',
    file: 'apps/web/lib/saturation.ts',
    edits: [
      {
        find: '  for (let i = days.length - 2; i >= 0; i -= 1) {',
        replace: '  for (let i = days.length - 1; i >= 0; i -= 1) {',
      },
    ],
    expect: 'hoje é parcial e não entra',
  },
  {
    id: 'A1.86',
    what: 'a série por dia do painel perde o teto de linhas (armadilha 4)',
    pkg: 'api',
    test: 'tests/services/uptime.service.test.ts',
    file: 'apps/api/src/services/uptime.service.ts',
    dropLine: '    take: UPTIME_SERIES_DAYS,',
    expect: 'pede os últimos dias UTC, hoje incluído, com teto de linhas',
  },
  // ── Fase 13 (13c): a métrica de leitura volta a medir leitores ──────────
  {
    id: 'A1.87',
    what: 'a medição volta a contar as ferramentas — `navigator.webdriver` ignorado',
    pkg: 'web',
    test: 'tests/lib/analytics.test.ts',
    file: 'apps/web/lib/analytics/consent.ts',
    edits: [
      {
        find: '  return !browserOptedOut() && !browserAutomated();',
        replace: '  return !browserOptedOut();',
      },
    ],
    expect: 'não mede navegador sob automação — as nossas ferramentas não são leitores',
  },
  {
    id: 'A1.88',
    what: 'o texto que cabe na tela volta a "nascer lido" — a medição da montagem conta',
    pkg: 'web',
    test: 'tests/components/scroll-depth.test.tsx',
    file: 'apps/web/components/analytics/scroll-depth.tsx',
    edits: [
      {
        find: "    window.addEventListener('scroll', onScroll, { passive: true });",
        replace:
          "    engaged = true;\n    schedule();\n    window.addEventListener('scroll', onScroll, { passive: true });",
      },
    ],
    expect: 'não conta como lido o texto que cabe na tela sem o leitor rolar',
  },
  {
    id: 'A1.89',
    what: 'o redimensionamento da captura de página inteira conta como leitura',
    pkg: 'web',
    test: 'tests/components/scroll-depth.test.tsx',
    file: 'apps/web/components/analytics/scroll-depth.tsx',
    edits: [
      {
        find: "    window.addEventListener('resize', schedule, { passive: true });",
        replace: "    window.addEventListener('resize', onScroll, { passive: true });",
      },
    ],
    expect: 'não conta o redimensionamento como leitura',
  },
  {
    id: 'A1.90',
    what: 'a visualização sai dobrada na montagem dupla do StrictMode',
    pkg: 'web',
    test: 'tests/components/scroll-depth.test.tsx',
    file: 'apps/web/components/analytics/scroll-depth.tsx',
    dropLine: '      viewed.current = contentId;',
    expect: 'não registra duas visualizações na montagem dupla do StrictMode',
  },
  {
    id: 'A1.91',
    what: 'a leitura completa volta a contar o 90% sem a visualização do par',
    pkg: 'api',
    test: 'tests/services/product-metrics.service.test.ts',
    file: 'apps/api/src/services/product-metrics.service.ts',
    edits: [
      {
        find: '      completed: [...vistas].filter((chave) => lidasAte90.has(chave)).length,',
        replace: '      completed: profundidade.scroll90,',
      },
    ],
    expect: 'só conta como completa a leitura cuja visualização está na janela',
  },
  {
    id: 'A1.92',
    what: 'a tela lê a API antiga, sem `viewed`, como "nenhuma tela vista" (armadilha 37)',
    pkg: 'web',
    test: 'tests/components/product-metrics-client.test.tsx',
    file: 'apps/web/lib/reading-depth.ts',
    edits: [
      {
        find: "    return { state: 'unavailable' };",
        replace: "    return { state: 'no-sample', viewed: 0 };",
      },
    ],
    expect: 'desenha "indisponível" quando a API no ar ainda não mede a tela vista',
  },
  // ── Fase 13 (13d): o Gitleaks varre o que o push trouxe ─────────────────
  {
    id: 'A1.93',
    what: 'o push volta a varrer com `--first-parent --no-merges` — o merge dá zero',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/gitleaks.yml',
    edits: [
      {
        find: '            log_opts="$BEFORE..$AFTER"',
        replace: '            log_opts="--no-merges --first-parent $BEFORE..$AFTER"',
      },
    ],
    expect: 'sem `--first-parent` nem `--no-merges`',
  },
  {
    id: 'A1.94',
    what: 'o binário do Gitleaks roda sem a conferência do sha256',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/gitleaks.yml',
    dropLine: 'sha256sum -c -',
    expect: 'conferido por sha256 antes de rodar',
  },
  {
    id: 'A1.95',
    what: 'a action volta a rodar no push — e varre zero commits no merge',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/gitleaks.yml',
    dropLine: "    if: github.event_name == 'pull_request'",
    expect: 'a action roda só no `pull_request`',
  },
  {
    id: 'A1.96',
    what: 'o `before` do evento interpolado no script (injeção por expressão)',
    pkg: 'api',
    test: 'tests/build/workflow-hardening.test.ts',
    file: '.github/workflows/gitleaks.yml',
    edits: [
      {
        find: '            range="$BEFORE..$AFTER"',
        replace: '            range="${{ github.event.before }}..$AFTER"',
      },
    ],
    expect: 'entram por `env:`, nunca interpolados no script',
  },
  // ── Fase 13 (13.5): a falha rápida de rede do feed ──────────────────────
  {
    id: 'A1.97',
    what: 'a falha rápida de rede volta a perder a fonte pelo dia — sem nova tentativa',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [
      {
        find: '    if (!isFastNetworkFailure(error, Date.now() - startedAt)) throw error;',
        replace: '    throw error;',
      },
    ],
    expect: 'tenta de novo, uma vez, a falha de rede que veio rápido',
  },
  {
    id: 'A1.98',
    what: 'a nova tentativa vale para tudo — o prazo estourado custa mais 30 s',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [
      {
        find: '  return error instanceof TypeError && elapsedMs < FEED_FAST_FAIL_MS;',
        replace: '  return elapsedMs >= 0;',
      },
    ],
    expect: 'não tenta de novo o prazo estourado',
  },
  {
    id: 'A1.99',
    what: 'a nova tentativa vale também para a falha de rede lenta',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [
      {
        find: '  return error instanceof TypeError && elapsedMs < FEED_FAST_FAIL_MS;',
        replace: '  return error instanceof TypeError && elapsedMs >= 0;',
      },
    ],
    expect: 'não tenta de novo a falha de rede lenta',
  },
  {
    id: 'A1.100',
    what: 'o `failureReason` volta a gravar só "fetch failed" — a causa do undici some',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [
      {
        find: '        failure: describeFeedFailure(result.reason),',
        replace:
          '        failure: result.reason instanceof Error ? result.reason.message : String(result.reason),',
      },
    ],
    expect: 'grava a causa do undici, não só "fetch failed"',
  },
  {
    id: 'A1.101',
    what: 'a segunda tentativa bate de novo na mesma hora, sem a pausa',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    dropLine: '    await new Promise((resolve) => setTimeout(resolve, FEED_RETRY_DELAY_MS));',
    expect: 'espera antes da segunda tentativa',
  },
  // ── Fase 13 (13.7): a sonda do par de JWT, sem segredo no CI ────────────
  {
    id: 'A1.102',
    what: 'a rota da sonda na API passa a aceitar o token de sessão, e recusa o dela',
    pkg: 'api',
    test: 'tests/security/authorization-matrix.test.ts',
    file: 'apps/api/src/routes/health/index.ts',
    edits: [
      {
        find: "    await probe.register(authPlugin, { purpose: 'health-probe' });",
        replace: '    await probe.register(authPlugin);',
      },
    ],
    expect: 'lets the health-probe token through',
  },
  {
    id: 'A1.103',
    what: 'a sonda do web lê o 401 da API como "inesperado", e o batimento perde a causa',
    pkg: 'web',
    test: 'tests/routes/health-auth-api.test.ts',
    file: 'apps/web/app/api/health/auth/route.ts',
    dropLine: "    if (response.status === 401) return result('rejected', 401);",
    expect: 'says rejected',
  },
  {
    id: 'A1.104',
    what: 'o cron dá por fresca a sonda recusada hoje — o par quebrado não reinsiste',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/lib/daily-revalidation.ts',
    edits: [
      {
        find: `        '^(?=[\\\\s\\\\S]*"ok":true)(?=[\\\\s\\\\S]*"checkedAt":"' + literal(runDate).source + ')',`,
        replace: `        '^(?=[\\\\s\\\\S]*"ok":)(?=[\\\\s\\\\S]*"checkedAt":"' + literal(runDate).source + ')',`,
      },
    ],
    expect: "counts as fresh only when today's probe was accepted",
  },
  {
    id: 'A1.105',
    what: 'o batimento aceita a sonda de ontem — o cron que não perguntou hoje passa calado',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [{ find: '    } else if (day !== today) {', replace: "    } else if (day === 'nunca') {" }],
    expect: 'fails when the probe is from the day before',
  },
  {
    id: 'A1.106',
    what: 'o batimento culpa o login num dia sem briefing — duas linhas para uma causa',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    dropLine: "    checks.push({ id: 'login', state: 'skipped', summary: 'depende do briefing de hoje' });",
    expect: 'does not ask about the login on a day without the briefing',
  },
  {
    id: 'A1.107',
    what: 'o fetch da sonda volta a `no-store` — a rota vira `ƒ` e cada pedido acorda o Render',
    pkg: 'web',
    test: 'tests/lib/rendering-mode.test.ts',
    file: 'apps/web/app/api/health/auth/route.ts',
    edits: [{ find: '      next: { revalidate: 86400 },', replace: "      cache: 'no-store'," }],
    expect: 'never opts a revalidating file into dynamic rendering through its fetch',
  },
  // ── Fase 13: a revisão de 09/10/2026 ────────────────────────────────────
  {
    id: 'A1.108',
    what: 'os limiares da matéria anterior valem para a seguinte quando o componente é reaproveitado',
    pkg: 'web',
    test: 'tests/components/scroll-depth.test.tsx',
    file: 'apps/web/components/analytics/scroll-depth.tsx',
    dropLine: '      reached.current = new Set();',
    expect: 'mede de novo quando o mesmo componente passa a mostrar outro conteúdo',
  },
  {
    id: 'A1.109',
    what: 'a tela deixa passar o "12427" — o teto só na API, e a mensagem do 400 errada',
    pkg: 'web',
    test: 'tests/components/api-health.test.tsx',
    file: 'apps/web/components/admin/plan-reading-form.tsx',
    edits: [{ find: '    if (hours > PLAN_READING_MAX_HOURS) {', replace: '    if (hours < 0) {' }],
    expect: 'refuses, before sending, the digit too many',
  },
  {
    id: 'A1.110',
    what: 'o Lighthouse CI sem `--enable-automation` — o Chrome do runner não declara a automação, e cada carga da Home vira `homepage_view`',
    pkg: 'web',
    test: 'tests/lib/analytics.test.ts',
    file: '.lighthouserc.json',
    edits: [{ find: '"--no-sandbox --enable-automation"', replace: '"--no-sandbox"' }],
    expect: 'o Lighthouse CI declara a automação',
  },
  // ── As cotas do Hobby da Vercel (item 102, 16/10/2026) ───────────────────
  {
    id: 'A1.111',
    what: 'a miniatura volta ao `srcset` inteiro — nove larguras, e o `src` a 1920 px para quem lê o `src`',
    pkg: 'web',
    test: 'tests/security/image-optimizer.test.ts',
    file: 'apps/web/components/editorial/story-card-horizontal.tsx',
    edits: [{ find: '            fixedWidth={FIXED_IMAGE_WIDTH.thumbnail}', replace: "            sizes='96px'" }],
    expect: 'só os dois heros pedem `sizes` ao `StoryImage`',
  },
  {
    id: 'A1.112',
    what: 'uma largura fixa fora de `deviceSizes`/`imageSizes` — o otimizador responde 400 e a foto vira placeholder',
    pkg: 'web',
    test: 'tests/security/image-optimizer.test.ts',
    file: 'apps/web/lib/image-widths.ts',
    edits: [{ find: '  thumbnail: 192,', replace: '  thumbnail: 256,' }],
    expect: 'toda largura fixa é uma que o otimizador aceita',
  },
  {
    id: 'A1.113',
    what: 'a URL de largura fixa diverge da do carregador do Next — a mesma foto em duas chaves de cache',
    pkg: 'web',
    test: 'tests/security/image-optimizer.test.ts',
    file: 'apps/web/lib/image-widths.ts',
    edits: [{ find: 'const OPTIMIZER_QUALITY = 75;', replace: 'const OPTIMIZER_QUALITY = 80;' }],
    expect: 'a URL é a mesma que o carregador do Next escreve',
  },
  {
    id: 'A1.114',
    what: 'o `StoryImage` de largura fixa deixa de pedir `unoptimized` — o `next/image` volta a montar o `srcset`',
    pkg: 'web',
    test: 'tests/security/image-optimizer.test.ts',
    file: 'apps/web/components/editorial/story-image.tsx',
    edits: [{ find: 'unoptimized={fixedWidth !== undefined}', replace: 'unoptimized={false}' }],
    expect: 'a imagem de largura fixa sai com um `src` e sem `srcset`',
  },
  {
    id: 'A1.115',
    what: 'o `robots.txt` volta a deixar o robô pedir o otimizador de imagem',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    dropLine: '        disallow: IMAGE_OPTIMIZER,',
    expect: 'não deixa o robô pedir o otimizador de imagem',
  },
  {
    id: 'A1.116',
    what: 'o `robots.txt` bloqueia `/_next` inteiro — o Google perde o JS e o CSS com que renderiza',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: "const IMAGE_OPTIMIZER = '/_next/image';", replace: "const IMAGE_OPTIMIZER = '/_next';" }],
    expect: 'deixa o resto do site, inclusive o JavaScript e o CSS da renderização',
  },
  {
    id: 'A1.122',
    what: 'o grupo do ClaudeBot sem o otimizador de imagem — ele não herda o `*`, e volta a transformar imagem',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: 'disallow: [IMAGE_OPTIMIZER, ...routing', replace: 'disallow: [...routing' }],
    expect: 'o ClaudeBot também não pede o otimizador',
  },
  {
    id: 'A1.123',
    what: 'o ClaudeBot volta a poder pedir as matérias — 578 das 597 regenerações da ISR em 16/10',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [
      {
        find: 'disallow: [IMAGE_OPTIMIZER, ...routing.locales.map((locale) => `/${locale}/news/`)],',
        replace: 'disallow: [IMAGE_OPTIMIZER],',
      },
    ],
    expect: 'o ClaudeBot não regenera as matérias',
  },
  {
    id: 'A1.124',
    what: 'o bloqueio do ClaudeBot sem a barra final — leva a listagem `/news` junto com as matérias',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: '`/${locale}/news/`', replace: '`/${locale}/news`' }],
    expect: 'o ClaudeBot ainda lê a Home, os briefings e as listagens',
  },
  {
    id: 'A1.125',
    what: 'um `StoryImage` com `sizes` fora de `components/editorial` — a varredura de uma pasta só não o via',
    pkg: 'web',
    test: 'tests/security/image-optimizer.test.ts',
    file: 'apps/web/components/news/guard-mutation-story-image.tsx',
    create:
      "// Arquivo criado pelo scripts/guard-mutations.mjs; é apagado ao fim.\nimport { StoryImage } from '@/components/editorial/story-image';\n\nexport function GuardMutation() {\n  return <StoryImage src='https://x.test/a.jpg' alt='' sizes='96px' />;\n}\n",
    expect: 'só os dois heros pedem `sizes` ao `StoryImage`',
  },
  {
    id: 'A1.117',
    what: 'um namespace que um card público lê fica fora do recorte — a página imprime `news.chave`',
    pkg: 'web',
    test: 'tests/lib/client-messages.test.ts',
    file: 'apps/web/lib/i18n.ts',
    dropLine: "  'news',",
    expect: 'o recorte é exatamente o que as páginas públicas leem',
  },
  {
    id: 'A1.118',
    what: 'o recorte volta a levar `admin` a toda página da ISR',
    pkg: 'web',
    test: 'tests/lib/client-messages.test.ts',
    file: 'apps/web/lib/i18n.ts',
    edits: [{ find: "  'article',\n", replace: "  'admin',\n  'article',\n" }],
    expect: 'o recorte é exatamente o que as páginas públicas leem',
  },
  {
    id: 'A1.119',
    what: 'o layout de idioma volta a mandar o dicionário inteiro',
    pkg: 'web',
    test: 'tests/lib/client-messages.test.ts',
    file: 'apps/web/app/[locale]/layout.tsx',
    edits: [
      {
        find: 'messages={pickMessages(messages, PUBLIC_CLIENT_NAMESPACES)}',
        replace: 'messages={messages}',
      },
    ],
    expect: 'o layout de idioma manda o recorte',
  },
  {
    id: 'A1.120',
    what: 'a `/favorites` perde o `FullMessagesProvider` — a `AccountNav` lê `account` sem o dicionário',
    pkg: 'web',
    test: 'tests/lib/client-messages.test.ts',
    file: 'apps/web/app/[locale]/favorites/page.tsx',
    edits: [
      { find: '    <FullMessagesProvider>\n', replace: '    <>\n' },
      { find: '    </FullMessagesProvider>\n', replace: '    </>\n' },
    ],
    expect: 'componente privado só é importado de tela que traz o dicionário inteiro',
  },
  {
    id: 'A1.121',
    what: 'o dicionário inteiro numa tela que deixou de ser `force-dynamic` — o peso volta à ISR',
    pkg: 'web',
    test: 'tests/lib/client-messages.test.ts',
    file: 'apps/web/app/[locale]/favorites/page.tsx',
    dropLine: "export const dynamic = 'force-dynamic';",
    expect: 'o dicionário inteiro só vai a segmento `force-dynamic`',
  },
  // ── 13.3 — o envelope do cron e o Node do Render (22/10/2026) ────────────
  {
    id: 'A1.126',
    what: 'o aquecimento volta a duas tentativas — 50 s de janela contra uma acordada de ~53 s',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/lib/timeouts.ts',
    edits: [{ find: 'export const PIPELINE_WARM_ATTEMPTS = 3;', replace: 'export const PIPELINE_WARM_ATTEMPTS = 2;' }],
    expect: 'keeps a wake attempt in flight when the API finishes waking',
  },
  {
    id: 'A1.127',
    what: 'o disparo volta a quatro tentativas com o aquecimento em três — o pior caso passa do `maxDuration`',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/lib/timeouts.ts',
    edits: [{ find: 'export const PIPELINE_TRIGGER_ATTEMPTS = 3;', replace: 'export const PIPELINE_TRIGGER_ATTEMPTS = 4;' }],
    expect: 'fits the worst case of waking, triggering and waiting for the run',
  },
  {
    id: 'A1.128',
    what: 'a espera pelo run volta a 90 s com o aquecimento em três tentativas',
    pkg: 'web',
    test: 'tests/lib/daily-revalidation.test.ts',
    file: 'apps/web/lib/timeouts.ts',
    edits: [{ find: 'export const PIPELINE_SETTLE_MAX_MS = 85_000;', replace: 'export const PIPELINE_SETTLE_MAX_MS = 90_000;' }],
    expect: 'fits the worst case of waking, triggering and waiting for the run',
  },
  {
    id: 'A1.129',
    what: 'a sonda do run volta ao prazo fixo de 8 s — passa do fim da espera, fora da conta do envelope',
    pkg: 'web',
    test: 'tests/routes/daily-news-api.test.ts',
    file: 'apps/web/app/api/cron/daily-news/route.ts',
    edits: [
      {
        find: 'signal: AbortSignal.timeout(Math.max(1, Math.min(API_TIMEOUT_MS, deadline - Date.now()))),',
        replace: 'signal: AbortSignal.timeout(API_TIMEOUT_MS),',
      },
    ],
    expect: 'never lets a status poll wait past the deadline',
  },
  {
    id: 'A1.130',
    what: 'o Render volta a um Node fixado no patch — a 22.12.0 de dez/2024, sem as correções de segurança',
    pkg: 'api',
    test: 'tests/build/node-version.test.ts',
    file: 'render.yaml',
    edits: [{ find: '        value: "22"', replace: '        value: "22.12.0"' }],
    expect: 'declares only the major',
  },
  {
    id: 'A1.131',
    what: 'o Render sobe de major sozinho, sem o CI acompanhar',
    pkg: 'api',
    test: 'tests/build/node-version.test.ts',
    file: 'render.yaml',
    edits: [{ find: '        value: "22"', replace: '        value: "24"' }],
    expect: 'runs the same major the CI tests',
  },
  // ── As advisories de 22–23/10 (24/10/2026) ───────────────────────────────
  {
    id: 'A1.132',
    what: 'o corpo da API volta ao 1 MB padrão do Fastify — um `[0,0,…]` passa dos 512 MB no `zod@3`',
    pkg: 'api',
    test: 'tests/security/body-limit.test.ts',
    file: 'apps/api/src/app.ts',
    dropLine: '    bodyLimit: REQUEST_BODY_LIMIT_BYTES,',
    expect: 'is wired into the server at 64 KB',
  },
  {
    id: 'A1.133',
    what: 'o teto do corpo sobe para 1 MB na constante',
    pkg: 'api',
    test: 'tests/security/body-limit.test.ts',
    file: 'apps/api/src/app.ts',
    edits: [{ find: 'export const REQUEST_BODY_LIMIT_BYTES = 64 * 1024;', replace: 'export const REQUEST_BODY_LIMIT_BYTES = 1024 * 1024;' }],
    expect: 'is wired into the server at 64 KB',
  },
  {
    id: 'A1.134',
    what: 'o teto do corpo desce abaixo do maior lote legítimo de eventos',
    pkg: 'api',
    test: 'tests/security/body-limit.test.ts',
    file: 'apps/api/src/app.ts',
    edits: [{ find: 'export const REQUEST_BODY_LIMIT_BYTES = 64 * 1024;', replace: 'export const REQUEST_BODY_LIMIT_BYTES = 16 * 1024;' }],
    expect: 'fits the largest legitimate batch of events',
  },
  {
    id: 'A1.135',
    what: 'o `sharp` entra no lockfile — as duas RCE do otimizador de imagem passam a alcançar',
    pkg: 'web',
    test: 'tests/security/browser-surface.test.ts',
    file: 'pnpm-lock.yaml',
    append: '\n  sharp@0.34.0:\n    resolution: {integrity: sha512-guard-mutation}\n',
    expect: 'o `sharp` não está na árvore',
  },
  {
    id: 'A1.136',
    what: 'a primeira Server Action — quatro DoS do `next@14` e a GHSA-p3m5-59mp-jv5r passam a alcançar',
    pkg: 'web',
    test: 'tests/security/browser-surface.test.ts',
    file: 'apps/web/lib/guard-mutation-action.ts',
    create: "'use server';\n// Arquivo criado pelo scripts/guard-mutations.mjs; é apagado ao fim.\nexport async function guardMutation() {}\n",
    expect: 'não existe Server Action no projeto',
  },
  {
    id: 'A1.137',
    what: 'o GPTBot e o Applebot saem do grupo das matérias — a API do Render volta a ficar acordada 22–24 h/dia (10/11)',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: "userAgent: ['ClaudeBot', 'GPTBot', 'Applebot'],", replace: "userAgent: 'ClaudeBot'," }],
    expect: 'o GPTBot não regenera as matérias',
  },
  {
    id: 'A1.138',
    what: 'o Applebot sozinho fora do grupo — 638 regenerações de `/news/[id]` em 12 h no log de 10/11',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: "'GPTBot', 'Applebot'],", replace: "'GPTBot']," }],
    expect: 'o Applebot não regenera as matérias',
  },
  {
    id: 'A1.139',
    what: 'um robô de busca entra no grupo das matérias por engano — o Google deixa de ler quem leva leitor a elas',
    pkg: 'web',
    test: 'tests/lib/robots.test.ts',
    file: 'apps/web/app/robots.ts',
    edits: [{ find: "'GPTBot', 'Applebot'],", replace: "'GPTBot', 'Applebot', 'Bingbot']," }],
    expect: 'o grupo `*` não muda',
  },
  {
    id: 'A1.140',
    what: 'o blueprint volta ao `gemini-2.5-flash` e o default não — um serviço recriado nasce com o modelo que desliga em 01/12/2026',
    pkg: 'api',
    test: 'tests/build/env-defaults.test.ts',
    file: 'render.yaml',
    edits: [{ find: 'value: gemini-3.8-flash', replace: 'value: gemini-2.5-flash' }],
    expect: 'o blueprint publica o default do schema',
  },
  {
    id: 'A1.141',
    what: 'o cron interno volta ao topo da hora — 8 de 9 runs das 11:00:00 caíam no Groq',
    pkg: 'api',
    test: 'tests/build/env-defaults.test.ts',
    file: 'apps/api/src/config/env.ts',
    edits: [{ find: "default('20 8 * * *')", replace: "default('0 8 * * *')" }],
    expect: 'o cron interno não dispara no topo da hora',
  },
  {
    id: 'A1.142',
    what: 'a tabela do `docs/setup.md` fica com o modelo antigo depois da troca',
    pkg: 'api',
    test: 'tests/build/env-defaults.test.ts',
    file: 'docs/setup.md',
    edits: [{ find: '(default `gemini-3.8-flash`', replace: '(default `gemini-2.5-flash`' }],
    expect: "a tabela de 'docs/setup.md' escreve o default do schema",
  },
  {
    id: 'A1.143',
    what: 'o default da Gemini volta a um modelo com desligamento anunciado',
    pkg: 'api',
    test: 'tests/build/env-defaults.test.ts',
    file: 'apps/api/src/config/env.ts',
    edits: [{ find: "default('gemini-3.8-flash')", replace: "default('gemini-2.5-flash')" }],
    expect: 'o default dos modelos não é um modelo com desligamento anunciado',
  },
  {
    id: 'A1.144',
    what: 'uma palavra-chave do classificador muda e a versão das regras não — a correção nunca alcança o acervo gravado',
    pkg: 'api',
    test: 'tests/services/renormalize-rules.test.ts',
    file: 'apps/api/src/services/category-classifier.service.ts',
    edits: [{ find: "'tarifa', 'tarifas',", replace: "'tarifa', 'tarifaz'," }],
    expect: 'a versão das regras acompanha o código das regras',
  },
  {
    id: 'A1.145',
    what: 'o Heartbeat deixa de perguntar as horas — nove dias de 22–24 h sem ninguém saber (02–10/11)',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [
      {
        find: 'const hours = up ? await get(opts.fetch, `${opts.apiUrl}/api/health/hours`, PAGE_TIMEOUT_MS) : null;',
        replace: 'const hours = null;',
      },
    ],
    expect: 'asks both Homes, the health, the latest briefing, the hours and the login probe',
  },
  {
    id: 'A1.146',
    what: 'o portão de saída perde o piso de publicação — o briefing de 610 caracteres de 06/12 vai ao ar',
    pkg: 'api',
    test: 'tests/providers/output-guard.test.ts',
    file: 'apps/api/src/providers/ai/output-guard.ts',
    edits: [{ find: 'if (chars < MIN_ARTICLE_CONTENT_LENGTH_TO_PUBLISH) {', replace: 'if (false) {' }],
    expect: 'blocks the 610-character briefing of 06/12 by the floor',
  },
  {
    id: 'A1.147',
    what: 'o portão de saída deixa de ler o fim do corpo — o briefing parado no meio da frase vai ao ar',
    pkg: 'api',
    test: 'tests/providers/output-guard.test.ts',
    file: 'apps/api/src/providers/ai/output-guard.ts',
    edits: [{ find: '} else if (!endsAsCompleteSentence(article.content)) {', replace: '} else if (false) {' }],
    expect: 'blocks a briefing that stops mid-sentence',
  },
  {
    id: 'A1.148',
    what: 'o batimento volta a perguntar pelo briefing de hoje pelo relógio — o agendado atrasado de madrugada reprova por nada',
    pkg: 'api',
    test: 'tests/scripts/heartbeat.test.ts',
    file: 'apps/api/scripts/heartbeat.ts',
    edits: [{ find: 'now.getTime() < due.getTime() ? new Date(now.getTime() - DAY_MS) : now', replace: 'now' }],
    expect: 'before the cron of the day, asks for yesterday',
  },
  {
    id: 'A1.149',
    what: 'o feed volta a ser pedido sem se identificar — a TechCrunch responde 403 ao User-Agent do undici',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [{ find: "headers: { 'user-agent': FEED_USER_AGENT, ", replace: 'headers: { ' }],
    expect: 'should detect charset from Content-Type header',
  },
  {
    id: 'A1.150',
    what: 'a resposta de erro volta ao parser como XML — a recusa vira "Invalid character in entity name"',
    pkg: 'api',
    test: 'tests/providers/rss.provider.test.ts',
    file: 'apps/api/src/providers/news/rss.provider.ts',
    edits: [{ find: '  if (!response.ok) {', replace: '  if (false) {' }],
    expect: 'names an HTTP refusal as one',
  },
  // ── Controles: o script se vendo falhar ──────────────────────────────────
  {
    id: 'C.01',
    what: 'controle — um comentário inócuo no arquivo que a taxonomia varre',
    pkg: 'api',
    test: 'tests/utils/error-taxonomy.test.ts',
    file: 'apps/api/src/utils/errors.ts',
    append: '\n// Comentário inócuo do guard-mutations: nenhuma guarda deve reprovar.\n',
    control: true,
  },
  {
    id: 'C.02',
    what: 'controle — um comentário inócuo no redator do BFF',
    pkg: 'web',
    test: 'tests/lib/trust-boundary.test.ts',
    file: 'apps/web/lib/log-server-error.ts',
    append: '\n// Comentário inócuo do guard-mutations: nenhuma guarda deve reprovar.\n',
    control: true,
  },
  {
    id: 'C.03',
    what: 'controle — um comentário numa regra da etapa 8.5 não muda a versão das regras',
    pkg: 'api',
    test: 'tests/services/renormalize-rules.test.ts',
    file: 'apps/api/src/providers/news/feed-text.ts',
    append: '\n// Comentário inócuo do guard-mutations: nenhuma guarda deve reprovar.\n',
    control: true,
  },
];

/**
 * Suítes que leem fonte e **não** são guardas do plano de observabilidade —
 * cada uma com o motivo. Uma suíte leitora fora da tabela e fora daqui
 * reprova a cobertura: é assim que uma guarda nova entra sozinha.
 */
const EXCLUDED = {
  'api:tests/build/env-parity.test.ts': 'V2, Fase 11 (24/08) — variável do schema ⇒ linha no blueprint; anterior ao plano',
  'api:tests/build/runtime-deps.test.ts': 'V2 (22/08, PR #122) — pacote do workspace importado em runtime; anterior ao plano',
  'api:tests/docs/feed-count-drift.test.ts': 'V2, item 41 (31/08) — a contagem de feeds em prosa; anterior ao plano',
  'api:tests/security/events-ingest-ceiling.test.ts': 'V2, Fase 11 (24/08) — o teto de /api/events; anterior ao plano',
  'web:tests/lib/analytics-catalog.test.ts': 'V2, Fase 8 (24/08) — evento do catálogo ⇒ call site; anterior ao plano',
  'web:tests/lib/design-tokens.test.ts': 'V2 (20/08) — tokens do @theme; anterior ao plano, sem asserção nova dele',
  'web:tests/lib/i18n-messages.test.ts': 'V2 (16/08) — paridade dos JSONs de idioma; anterior ao plano',
  'web:tests/lib/images.test.ts': 'V2 (22/08) — hosts de imagem; anterior ao plano',
  'web:tests/lib/markdown-text.test.ts': 'V2, pós-Fase 12 (01/09) — limpeza de Markdown em metadata; anterior ao plano',
  'web:tests/lib/seo.test.ts': 'V2 (22/08) — metadata; anterior ao plano',
  'web:tests/routes/events-anonymity.test.ts': 'V2, Fase 11 (24/08) — anonimato do BFF de eventos; anterior ao plano',
  'web:tests/security/response-headers.test.ts': 'V2, Fase 10 (24/08) — o plano (5c) só trocou prosa ("15 páginas")',
};

// ── Execução ───────────────────────────────────────────────────────────────

function git(args) {
  const res = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
  if (res.status !== 0) throw new Error(`git ${args.join(' ')}: ${res.stderr}`);
  return res.stdout;
}

function backupPath(rel) {
  return path.join(BACKUP_DIR, rel.replace(/[\\/:]/g, '__'));
}

function readManifest() {
  return existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : [];
}

function writeManifest(entries) {
  if (entries.length === 0) {
    rmSync(MANIFEST, { force: true });
    return;
  }
  writeFileSync(MANIFEST, JSON.stringify(entries, null, 2));
}

/** Devolve o arquivo ao estado de antes da mutação, pelos bytes copiados. */
function restore(entry) {
  const abs = path.join(ROOT, entry.rel);
  if (entry.created) {
    if (existsSync(abs)) unlinkSync(abs);
  } else {
    copyFileSync(backupPath(entry.rel), abs);
  }
  writeManifest(readManifest().filter((other) => other.rel !== entry.rel));
}

function restoreAll() {
  const pending = readManifest();
  if (pending.length === 0) {
    console.log('Nada pendente — nenhum arquivo ficou mutado.');
    return;
  }
  for (const entry of pending) {
    restore(entry);
    console.log(`restaurado: ${entry.rel}${entry.created ? ' (apagado — tinha sido criado)' : ''}`);
  }
}

function countOccurrences(text, needle) {
  if (needle.length === 0) return 0;
  let count = 0;
  let at = text.indexOf(needle);
  while (at !== -1) {
    count++;
    at = text.indexOf(needle, at + needle.length);
  }
  return count;
}

/** Aplica a mutação ao texto normalizado; lança se ela não acontecer. */
function mutate(text, mutation) {
  if (mutation.append !== undefined) return text + mutation.append;
  if (mutation.dropLine !== undefined) {
    const all = text.split('\n');
    const hits = all.filter((line) => line.includes(mutation.dropLine));
    if (hits.length !== 1) {
      throw new Error(`dropLine casou ${hits.length} linhas (tem de ser 1): ${mutation.dropLine}`);
    }
    return all.filter((line) => !line.includes(mutation.dropLine)).join('\n');
  }
  let out = text;
  for (const { find, replace } of mutation.edits) {
    const n = countOccurrences(out, find);
    if (n !== 1) throw new Error(`o trecho ocorre ${n} vezes (tem de ser 1): ${JSON.stringify(find).slice(0, 120)}`);
    out = out.replace(find, () => replace);
  }
  if (out === text) throw new Error('a mutação não mudou o arquivo');
  return out;
}

function vitestBin(pkgDir) {
  const req = createRequire(path.join(pkgDir, 'package.json'));
  return path.join(path.dirname(req.resolve('vitest/package.json')), 'vitest.mjs');
}

/** Roda um arquivo de teste e devolve o que o reporter JSON diz. */
function runTest(mutation) {
  const pkgDir = path.join(ROOT, PACKAGES[mutation.pkg]);
  const out = path.join(RESULTS_DIR, `${mutation.id}.json`);
  rmSync(out, { force: true });
  const res = spawnSync(
    process.execPath,
    [vitestBin(pkgDir), 'run', mutation.test, '--reporter=json', `--outputFile=${out}`],
    {
      cwd: pkgDir,
      encoding: 'utf8',
      env: { ...process.env, FORCE_COLOR: '0', CI: '1' },
      timeout: 300_000,
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  if (!existsSync(out)) {
    return { ran: false, error: `sem resultado do vitest (status ${res.status}): ${(res.stderr || res.stdout).slice(-400)}` };
  }
  const report = JSON.parse(readFileSync(out, 'utf8'));
  const failed = [];
  const suiteErrors = [];
  for (const file of report.testResults ?? []) {
    if (file.status === 'failed' && (file.assertionResults ?? []).every((a) => a.status !== 'failed')) {
      suiteErrors.push((file.message ?? '').split('\n')[0]);
    }
    for (const assertion of file.assertionResults ?? []) {
      if (assertion.status === 'failed') failed.push(assertion.fullName ?? assertion.title);
    }
  }
  return { ran: true, numTotal: report.numTotalTests, numFailed: report.numFailedTests, failed, suiteErrors };
}

function runOne(mutation) {
  const rel = mutation.file;
  const abs = path.join(ROOT, rel);
  const created = mutation.create !== undefined;

  if (created) {
    if (existsSync(abs)) throw new Error(`${rel} já existe — a mutação cria o arquivo`);
  } else {
    if (!existsSync(abs)) throw new Error(`${rel} não existe`);
    const status = git(['status', '--porcelain', '--', rel]).trim();
    if (status) throw new Error(`${rel} não está limpo no git (${status}) — commit ou descarte antes de mutar`);
  }

  // O original sai da árvore ANTES de qualquer escrita, e o manifesto diz o que
  // está pendente — é o que o `--restore` lê se este processo morrer.
  if (!created) copyFileSync(abs, backupPath(rel));
  writeManifest([...readManifest(), { rel, created }]);

  try {
    if (created) {
      writeFileSync(abs, mutation.create);
    } else {
      const original = readFileSync(abs, 'utf8');
      const eol = original.includes('\r\n') ? '\r\n' : '\n';
      const mutated = mutate(original.replace(/\r\n/g, '\n'), mutation);
      writeFileSync(abs, eol === '\r\n' ? mutated.replace(/\n/g, '\r\n') : mutated);
    }
    return runTest(mutation);
  } finally {
    restore({ rel, created });
  }
}

function verdict(mutation, result) {
  if (!result.ran) return { ok: false, label: 'ERRO', detail: result.error };
  const failedSomething = result.numFailed > 0 || result.suiteErrors.length > 0;
  if (mutation.control) {
    return failedSomething
      ? { ok: false, label: 'reprovou (controle!)', detail: [...result.failed, ...result.suiteErrors].join(' | ') }
      : { ok: true, label: 'NÃO reprovou', detail: `${result.numTotal} testes verdes` };
  }
  if (!failedSomething) return { ok: false, label: 'NÃO reprovou', detail: `${result.numTotal} testes verdes` };
  const hit = result.failed.find((name) => mutation.expect && name.includes(mutation.expect));
  if (hit) {
    const others = result.failed.length - 1;
    return { ok: true, label: 'reprovou', detail: hit + (others > 0 ? ` (+${others})` : '') };
  }
  return {
    ok: false,
    label: mutation.expect ? 'reprovou por outro teste' : 'reprovou (sem esperado)',
    detail: [...result.failed, ...result.suiteErrors.map((e) => `erro de suíte: ${e}`)].join(' | '),
  };
}

// ── Cobertura derivada ─────────────────────────────────────────────────────

const READS_SOURCE = /\b(createSourceFile|readFileSync|readdirSync)\b/;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : walk(full);
    return [full];
  });
}

/** Toda suíte que lê fonte — direto, ou por um helper de `tests/` que lê. */
export function sourceReadingSuites() {
  const found = [];
  for (const [pkg, dir] of Object.entries(PACKAGES)) {
    const testsDir = path.join(ROOT, dir, 'tests');
    const files = walk(testsDir).filter((f) => /\.(ts|tsx)$/.test(f));
    const helpers = files
      .filter((f) => !/\.test\.tsx?$/.test(f) && READS_SOURCE.test(readFileSync(f, 'utf8')))
      .map((f) => path.basename(f).replace(/\.tsx?$/, ''));
    for (const file of files.filter((f) => /\.test\.tsx?$/.test(f))) {
      const text = readFileSync(file, 'utf8');
      const viaHelper = helpers.some((h) => new RegExp(`from '[./]+/helpers/${h}'`).test(text));
      if (READS_SOURCE.test(text) || viaHelper) {
        found.push(`${pkg}:${path.relative(path.join(ROOT, dir), file).split(path.sep).join('/')}`);
      }
    }
  }
  return found.sort();
}

export function coverageProblems() {
  const problems = [];
  const inTable = new Set(MUTATIONS.filter((m) => !m.control).map((m) => `${m.pkg}:${m.test}`));
  const readers = sourceReadingSuites();
  for (const suite of readers) {
    if (!inTable.has(suite) && !EXCLUDED[suite]) {
      problems.push(`${suite} lê fonte e não está na tabela nem em EXCLUDED`);
    }
  }
  for (const suite of Object.keys(EXCLUDED)) {
    if (!readers.includes(suite)) problems.push(`${suite} está em EXCLUDED e não é (mais) uma suíte leitora`);
    if (inTable.has(suite)) problems.push(`${suite} está na tabela e em EXCLUDED ao mesmo tempo`);
  }
  for (const m of MUTATIONS) {
    const test = path.join(ROOT, PACKAGES[m.pkg], m.test);
    if (!existsSync(test)) problems.push(`${m.id}: ${m.pkg}:${m.test} não existe`);
    if (!m.control && !m.expect) problems.push(`${m.id}: sem teste esperado`);
  }
  const ids = MUTATIONS.map((m) => m.id);
  for (const id of ids) if (ids.indexOf(id) !== ids.lastIndexOf(id)) problems.push(`${id} repetido`);
  return { problems, readers };
}

export { MUTATIONS, EXCLUDED };

// ── CLI ────────────────────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2);
  mkdirSync(BACKUP_DIR, { recursive: true });
  mkdirSync(RESULTS_DIR, { recursive: true });

  if (args.includes('--restore')) {
    restoreAll();
    return 0;
  }
  if (args.includes('--list')) {
    for (const m of MUTATIONS) console.log(`${m.id.padEnd(7)} ${m.pkg.padEnd(4)} ${m.test.padEnd(46)} ${m.what}`);
    return 0;
  }

  const { problems, readers } = coverageProblems();
  const suites = new Set(MUTATIONS.filter((m) => !m.control).map((m) => `${m.pkg}:${m.test}`));
  console.log(
    `Cobertura: ${readers.length} suítes leem fonte · ${suites.size} suítes na tabela · ${Object.keys(EXCLUDED).length} excluídas com motivo`,
  );
  for (const p of problems) console.log(`  ✗ ${p}`);
  if (args.includes('--coverage')) return problems.length === 0 ? 0 : 1;

  const pending = readManifest();
  if (pending.length > 0) {
    console.error(`\nHá arquivos mutados de uma execução anterior (${pending.map((e) => e.rel).join(', ')}).`);
    console.error('Rode `node scripts/guard-mutations.mjs --restore` antes.');
    return 2;
  }

  const onlyArg = args.find((a) => a.startsWith('--only'));
  const only = onlyArg ? (onlyArg.includes('=') ? onlyArg.split('=')[1] : args[args.indexOf(onlyArg) + 1]) : null;
  const selected = only
    ? MUTATIONS.filter((m) => only.split(',').some((prefix) => m.id.startsWith(prefix.trim())))
    : MUTATIONS;

  console.log(`\n${selected.length} mutações; cópias e resultados em ${WORK_DIR}\n`);
  const rows = [];
  for (const mutation of selected) {
    const started = Date.now();
    let v;
    try {
      v = verdict(mutation, runOne(mutation));
    } catch (error) {
      v = { ok: false, label: 'ERRO', detail: error instanceof Error ? error.message : String(error) };
    }
    const seconds = ((Date.now() - started) / 1000).toFixed(1);
    rows.push({ mutation, v });
    console.log(`${v.ok ? '✓' : '✗'} ${mutation.id.padEnd(7)} ${v.label.padEnd(26)} ${seconds.padStart(5)} s  ${v.detail}`);
  }

  const bad = rows.filter((r) => !r.v.ok);
  console.log(
    `\n${rows.length - bad.length}/${rows.length} como esperado` +
      (problems.length ? ` · cobertura com ${problems.length} problema(s)` : ' · cobertura completa'),
  );
  return bad.length === 0 && problems.length === 0 ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main();
}
