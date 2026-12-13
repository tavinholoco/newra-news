import Parser from 'rss-parser';
import { classifyCategory } from '../../services/category-classifier.service';
import { decodeEntities } from '../ai/ai-utils';
import {
  extractImageFromHtml,
  sanitizeContent,
  sanitizeDescription,
  sanitizeTitle,
  splitDekAndBody,
} from './feed-text';
import type { RawNewsItem } from '../types';
import { rssSources, type RssSource } from '../../config/rss-sources';
import { baseLogger } from '../../utils/logger';

interface CustomItem {
  mediaContent?: { $?: { url?: string } };
  mediaThumbnail?: { $?: { url?: string } };
}

/** Teto por feed. Ver a nota no `fetchFeedXml`. */
const FEED_TIMEOUT_MS = 30_000;

/**
 * **A falha rápida de rede ganha uma segunda chance** (13.5 do plano de
 * observabilidade, 09/10/2026). Em outubro, cinco feeds falharam com
 * `fetch failed` em 0,8–2,2 s — Folha três dias, Veja Saúde dois, Olhar
 * Digital e Trivela um —, nunca dois dias seguidos, e a coleta saiu degradada
 * em 5 de 9 dias. A Veja Saúde passou em 6 de 8: não é bloqueio de datacenter
 * (o que tirou o Drauzio no #243), é rede. Uma tentativa a mais, depois de
 * uma pausa, é o que separa o espirro do dia perdido.
 *
 * **A regra é estreita de propósito:** só o `TypeError` que o próprio
 * `fetch()` lança (a falha de conexão do undici) e só abaixo de
 * `FEED_FAST_FAIL_MS`. O prazo estourado não repete (seriam mais 30 s no
 * cron), o XML que não parseia não repete (a resposta chegou), e a falha
 * lenta não repete (não é o espirro que a medição mostrou).
 */
const FEED_FAST_FAIL_MS = 5_000;
const FEED_RETRY_DELAY_MS = 2_000;

/**
 * **Quem pede o feed se identifica — e é o que trouxe a TechCrunch de volta.**
 *
 * Até 13/12/2026 o `fetch` saía sem `User-Agent` próprio: o do undici é
 * `node`. A TechCrunch passou a responder **403 com uma página HTML** a esse
 * cabeçalho em **14/11/2026** — a última coleta boa foi em 13/11 —, e todo
 * run desde então saiu com a coleta degradada por uma fonte que não
 * respondia. Medido em 13/12: sem cabeçalho ou com `node`, 403 `text/html`;
 * com este, 200 `application/rss+xml`.
 *
 * **Honesto de propósito:** o nome do produto e o endereço que diz quem
 * somos, nunca um navegador de mentira. Um veículo que bloqueia leitor de
 * feed declarado está decidindo isso, e a decisão é dele.
 */
export const FEED_USER_AGENT = 'NewraNews/1.0 (+https://newra-news-web.vercel.app/about)';

const feedRequest = (): RequestInit => ({
  signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  headers: { 'user-agent': FEED_USER_AGENT, accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8' },
});

const parser = new Parser<Record<string, never>, CustomItem>({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: false }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: false }],
    ],
  },
});

/**
 * O desfecho de **um** feed configurado — uma entrada por fonte, sempre.
 *
 * Até a Fase 11 do plano de observabilidade o provider devolvia só as
 * falhas, e `fetchAll` descobria o feed vazio comparando os nomes presentes
 * nos itens com `rssSources`: quem não devolvia item não aparecia em lugar
 * nenhum do resultado. Com uma entrada por fonte, o vazio é `fetched: 0`
 * sem `failure`, e `fetchAll` deriva os avisos daqui em vez de reconstruí-los.
 * É também o que a `SourceHealth` grava — `fetched` e `latencyMs` não existiam
 * em lugar nenhum antes disto.
 */
export interface RssFeedOutcome {
  source: string;
  /** Itens depois do filtro de título/conteúdo. Zero quando falhou. */
  fetched: number;
  /** Do `fetch` ao parse; quando falhou, o tempo até a exceção (um timeout mede 30 s). */
  latencyMs: number;
  /** A mensagem da exceção, quando o feed lançou — timeout, DNS, XML inválido. */
  failure?: string;
}

export interface RssFetchResult {
  items: RawNewsItem[];
  /** Um por fonte configurada, na ordem de `sources`. */
  outcomes: RssFeedOutcome[];
}

/**
 * **Fonte que não rende nada avisa, e antes sumia em silêncio.**
 *
 * `Promise.allSettled` é o certo aqui — um feed fora do ar não pode derrubar a
 * coleta do dia —, mas ele descartava a rejeição sem deixar rastro nenhum além
 * do `console.warn`. A `Reuters` ficou na lista com **zero itens** até
 * 24/08/2026, quando a medição do acervo a expôs: `feeds.reuters.com` devolve
 * NXDOMAIN desde que a Reuters desligou os feeds públicos, e toda execução do
 * pipeline gastava uma resolução de DNS fadada a falhar.
 *
 * **O desfecho por feed é o que faltava para fechar essa distinção de vez.**
 * Em 03/09/2026 três feeds (Superinteressante, Veja Saúde, Drauzio Varella)
 * estavam em `ETIMEDOUT` havia dois dias e chegavam a `fetchAll` idênticos a
 * um feed que só publicou devagar — porque a rejeição já tinha sido engolida
 * aqui dentro antes de subir. Uma entrada por fonte, com a exceção quando
 * houve, é o que permite `fetchAll` classificar "não respondeu"
 * (`feed-failed`, conta como erro do run) diferente de "respondeu e não tinha
 * nada" (`feed-empty`, não conta — ver o cabeçalho de `FetchWarningKind`).
 *
 * **E cronometra**, desde a Fase 11 do plano de observabilidade: o
 * `allSettled` descartava o tempo, e "a Superinteressante demora 28 s para
 * responder" é o dia anterior ao `ETIMEDOUT` — visível só se alguém medir.
 *
 * O aviso por fonte continua saindo no log do Render, ao lado do resto da
 * execução. **Não vira teste de rede**: uma suíte que bate em todos os feeds
 * reprovaria no dia em que um publisher espirrasse, e gate que falha por
 * motivo alheio é gate que se aprende a ignorar.
 */
export async function fetchFromRssWithOutcomes(
  sources: RssSource[] = rssSources,
): Promise<RssFetchResult> {
  const settled = await Promise.all(sources.map((source) => timedSettled(() => fetchSource(source))));

  const outcomes: RssFeedOutcome[] = settled.map(({ result, latencyMs }, index) => {
    const name = sources[index]?.name ?? 'desconhecida';
    if (result.status === 'rejected') {
      baseLogger.warn({ feed: name, latencyMs, err: result.reason }, '[rss] feed falhou');
      return {
        source: name,
        fetched: 0,
        latencyMs,
        failure: describeFeedFailure(result.reason),
      };
    }
    if (result.value.length === 0) {
      baseLogger.warn({ feed: name, latencyMs }, '[rss] feed rendeu zero itens');
    }
    return { source: name, fetched: result.value.length, latencyMs };
  });

  const items = settled
    .map(({ result }) => result)
    .filter((r): r is PromiseFulfilledResult<RawNewsItem[]> => r.status === 'fulfilled')
    .flatMap((r) => r.value);

  return { items, outcomes };
}

/**
 * `Promise.allSettled` de um só, com o relógio ao lado. O tempo é medido
 * também na rejeição — é o que diz se o feed caiu na hora ou esperou o
 * timeout inteiro, e as duas coisas pedem ações diferentes.
 */
async function timedSettled<T>(
  run: () => Promise<T>,
): Promise<{ result: PromiseSettledResult<T>; latencyMs: number }> {
  const startedAt = Date.now();
  const [result] = await Promise.allSettled([run()]);
  return { result: result as PromiseSettledResult<T>, latencyMs: Date.now() - startedAt };
}

/**
 * Atalho para quem só precisa dos itens. Descarta `outcomes` — quem precisa
 * distinguir feed que falhou de feed que veio vazio usa
 * `fetchFromRssWithOutcomes` diretamente (é o que `fetchAll` faz).
 */
export async function fetchFromRss(sources: RssSource[] = rssSources): Promise<RawNewsItem[]> {
  return (await fetchFromRssWithOutcomes(sources)).items;
}

/**
 * A falha de um feed, como ela vai para o `failureReason` da `SourceHealth`.
 *
 * O undici lança `TypeError: fetch failed` para **toda** falha de conexão e
 * põe o motivo no `cause` — reset, DNS, TLS, conexão recusada pedem ações
 * diferentes e saíam todas como a mesma frase. A Fase 7a já tinha aprendido
 * isso no BFF (o `ECONNREFUSED` só existe ali dentro); a coluna não.
 */
export function describeFeedFailure(reason: unknown): string {
  if (!(reason instanceof Error)) return String(reason);
  const cause = reason.cause as { code?: unknown; message?: unknown } | undefined;
  if (cause && typeof cause.code === 'string') return `${reason.message} (${cause.code})`;
  if (cause && typeof cause.message === 'string' && cause.message) {
    return `${reason.message}: ${cause.message}`;
  }
  return reason.message;
}

/** A falha que a regra cobre: conexão do undici, e rápida. */
function isFastNetworkFailure(error: unknown, elapsedMs: number): boolean {
  return error instanceof TypeError && elapsedMs < FEED_FAST_FAIL_MS;
}

async function fetchWithRetry(url: string, feed: string): Promise<Response> {
  const startedAt = Date.now();
  try {
    return await fetch(url, feedRequest());
  } catch (error) {
    if (!isFastNetworkFailure(error, Date.now() - startedAt)) throw error;
    baseLogger.warn(
      { feed, reason: describeFeedFailure(error), retryInMs: FEED_RETRY_DELAY_MS },
      '[rss] falha rápida de rede; nova tentativa',
    );
    await new Promise((resolve) => setTimeout(resolve, FEED_RETRY_DELAY_MS));
    return fetch(url, feedRequest());
  }
}

async function fetchFeedXml(url: string, feed: string): Promise<string> {
  // **Prazo, pela mesma razão que o resto da fase.** Um feed que aceita a
  // conexão e não responde prenderia a etapa 1 do pipeline sem teto — e com
  // todas as fontes em paralelo basta uma. O provider de e-mail já tinha
  // o seu (15 s); este não tinha nenhum. Trinta segundos é folga sobre o pior
  // caso observado num feed lento e cabe no orçamento do cron diário.
  const response = await fetchWithRetry(url, feed);
  // **Uma resposta de erro não é um feed.** Antes daqui, o 403 da TechCrunch
  // ia ao parser como XML e a `SourceHealth` gravava "Invalid character in
  // entity name" — a frase do parser sobre a página de bloqueio, um mês
  // inteiro sem dizer que era uma recusa.
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`);
  }
  const buffer = await response.arrayBuffer();

  const contentType = response.headers.get('content-type') || '';
  const charsetMatch = contentType.match(/charset=([^\s;]+)/i);
  let charset = charsetMatch?.[1]?.trim() || '';

  if (!charset) {
    const peek = new TextDecoder('ascii').decode(
      new Uint8Array(buffer, 0, Math.min(200, buffer.byteLength)),
    );
    const xmlMatch = peek.match(/encoding=["']([^"']+)["']/i);
    charset = xmlMatch?.[1] || 'utf-8';
  }

  return new TextDecoder(charset).decode(buffer);
}

/**
 * A foto da materia, nos quatro lugares onde os feeds a escondem.
 *
 * Os tres primeiros sao campos declarados de RSS. **O quarto e o corpo**, e ele
 * entrou na Fase 12: a InfoMoney nao usa nenhum dos tres e poe a foto do post
 * como primeiro elemento do `content:encoded`, entao 107 das suas 108 noticias
 * no acervo diziam nao ter imagem tendo uma. E o ultimo da lista de proposito —
 * campo declarado e a intencao do veiculo; imagem de dentro do corpo e palpite,
 * ainda que bom.
 */
function extractImageUrl(
  item: CustomItem & { enclosure?: { url?: string } },
  content: string | null | undefined,
): string | null {
  if (item.enclosure?.url) return item.enclosure.url;
  if (item.mediaContent?.$?.url) return item.mediaContent.$.url;
  if (item.mediaThumbnail?.$?.url) return item.mediaThumbnail.$.url;
  return extractImageFromHtml(content);
}

const RFC822_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A hora de parede de um `pubDate` RFC 822, sem o fuso: `dd Mon yyyy hh:mm[:ss]`. */
const RFC822_WALL_CLOCK = /^(?:[A-Za-z]{3},\s*)?(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?/;

/**
 * O instante de publicação de um item.
 *
 * **Com `zone`, a hora de parede do `pubDate` é lida naquele deslocamento, e o
 * rótulo do feed é ignorado** — é o conserto do feed que declara o fuso errado
 * (a ESPN escreve a hora de Brasília com `EST`; ver `rss-sources.ts`). Um
 * `pubDate` fora da forma RFC 822 cai no `Date` de sempre: é melhor guardar a
 * data que o feed disse do que inventar uma.
 */
export function parsePubDate(raw: string | undefined, zone: string | undefined, now: Date = new Date()): Date {
  if (!raw) return now;
  if (zone) {
    const match = RFC822_WALL_CLOCK.exec(raw.trim());
    const month = match ? RFC822_MONTHS.indexOf(match[2]!) : -1;
    if (match && month >= 0) {
      const [, day, , year, hour, minute, second = '00'] = match;
      const pad = (value: string) => value.padStart(2, '0');
      return new Date(`${year}-${pad(String(month + 1))}-${pad(day!)}T${hour}:${minute}:${pad(second)}${zone}`);
    }
  }
  return new Date(raw);
}

async function fetchSource(source: RssSource): Promise<RawNewsItem[]> {
  const xml = await fetchFeedXml(source.url, source.name);
  const feed = await parser.parseString(xml);

  return feed.items
    .filter((item) => item.title && (item.contentSnippet || item.content))
    .map((item) => {
      // Decodificar **antes** de higienizar e classificar: o título repetido no
      // topo da descrição chega com entidades, e sem decodificar antes ele não
      // casa com o título e a linha duplicada sobrevive. Pelo mesmo motivo o
      // classificador passou a ver o texto limpo — antes ele recebia o título
      // cru, com entidade e quebra de linha.
      const title = sanitizeTitle(decodeEntities(item.title as string));
      // O texto inteiro, sem teto: `splitDekAndBody` é quem decide, logo
      // abaixo, quanto dele é subtítulo e quanto é corpo.
      const fullText = sanitizeDescription(
        decodeEntities((item.contentSnippet || item.content) as string),
        title,
      );
      // **O corpo passa pela mesma higiene que a descrição, e até a Fase 12 não
      // passava por nenhuma.** Ele ia cru para o banco: 63,7% do acervo com tag
      // HTML, metade abrindo com um `<img>` que a tela imprimia como texto.
      const excerpt = sanitizeContent(item.content, fullText);
      const { dek, body } = splitDekAndBody(fullText, excerpt);

      return {
        title,
        description: dek,
        content: body,
        source: source.name,
        sourceUrl: item.link ?? source.url,
        // O bruto, e não o higienizado: a tag `<img>` some no `sanitizeContent`.
        imageUrl: extractImageUrl(item, item.content),
        // O classificador lê o texto **inteiro**, não o dek recortado: o piso de
        // 5 palavras distintas foi calibrado contra o corpo, e alimentá-lo com
        // 320 caracteres mudaria a categoria de metade do acervo sem que nada
        // acusasse.
        category: source.category ?? classifyCategory(title, fullText),
        publishedAt: parsePubDate(item.pubDate, source.pubDateZone),
      };
    });
}
