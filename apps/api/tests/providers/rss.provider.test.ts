import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Category } from '@newranews/database';
import { FEED_USER_AGENT, fetchFromRss, fetchFromRssWithOutcomes, parsePubDate } from '../../src/providers/news/rss.provider';
import { rssSources, type RssSource } from '../../src/config/rss-sources';
import { baseLogger } from '../../src/utils/logger';

const { mockParseString } = vi.hoisted(() => ({ mockParseString: vi.fn() }));

vi.mock('rss-parser', () => ({
  default: vi.fn().mockImplementation(() => ({
    parseString: mockParseString,
  })),
}));

const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

const mockItem = {
  title: 'Notícia de Teste',
  contentSnippet: 'Descrição da notícia de teste',
  content: '<p>Conteúdo completo da notícia</p>',
  link: 'https://g1.globo.com/noticia-teste',
  enclosure: { url: 'https://g1.globo.com/image.jpg' },
  pubDate: 'Mon, 01 Jan 2024 12:00:00 +0000',
};

const sourceWithCategory: RssSource = {
  name: 'TechCrunch',
  url: 'https://techcrunch.com/feed/',
  category: Category.TECHNOLOGY,
};

const sourceWithoutCategory: RssSource = {
  name: 'G1',
  url: 'https://g1.globo.com/rss/g1/',
};

function mockFetchResponse(contentType = 'application/xml; charset=UTF-8', body = '') {
  mockFetch.mockResolvedValue({
    ok: true,
    status: 200,
    arrayBuffer: () => Promise.resolve(new TextEncoder().encode(body).buffer),
    headers: new Headers({ 'content-type': contentType }),
  });
}

beforeEach(() => {
  mockParseString.mockResolvedValue({ title: 'Test Feed', items: [mockItem] });
  mockFetchResponse();
});

afterEach(() => {
  mockParseString.mockReset();
  mockFetch.mockReset();
});

describe('fetchFromRss', () => {
  it('should return normalized items for a source with category', async () => {
    const result = await fetchFromRss([sourceWithCategory]);

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Notícia de Teste');
    expect(result[0].description).toBe('Descrição da notícia de teste');
    expect(result[0].source).toBe('TechCrunch');
    expect(result[0].sourceUrl).toBe('https://g1.globo.com/noticia-teste');
    expect(result[0].category).toBe(Category.TECHNOLOGY);
  });

  it('should fall back to Category.WORLD when source has no category and no keyword matches', async () => {
    const result = await fetchFromRss([sourceWithoutCategory]);

    expect(result[0].category).toBe(Category.WORLD);
  });

  it('should classify items by keywords when source has no category', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{
        ...mockItem,
        title: 'Futebol: time vence clássico e assume a liderança',
      }],
    });

    const result = await fetchFromRss([sourceWithoutCategory]);

    expect(result[0].category).toBe(Category.SPORTS);
  });

  it('should keep the source category and not classify by keywords', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{
        ...mockItem,
        title: 'Gol no fim: veja como foi a partida de futebol',
      }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].category).toBe(Category.TECHNOLOGY);
  });

  // A higiene do texto vive em `feed-text.ts` e é testada lá; estes dois
  // garantem que ela está **ligada** no provider — que foi o que faltou até
  // 21/08, quando o dek do hero chegou a produção repetindo o título.
  it('should sanitize the title and the description on the way in', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [
        {
          ...mockItem,
          title: '\nNotícia de Teste',
          contentSnippet:
            'Notícia de Teste\nDivulgação/Polícia Civil\nO corpo da matéria.',
        },
      ],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].title).toBe('Notícia de Teste');
    expect(result[0].description).toBe('O corpo da matéria.');
  });

  // O classificador recebia `item.title` cru — com entidade e quebra de linha —
  // enquanto o título gravado era o decodificado. Duas versões do mesmo campo.
  it('should classify from the sanitized text, not the raw feed title', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [
        {
          ...mockItem,
          title: '\nBolsa &amp; dólar: juros do Banco Central',
          contentSnippet: 'resumo',
        },
      ],
    });

    const result = await fetchFromRss([sourceWithoutCategory]);

    expect(result[0].title).toBe('Bolsa & dólar: juros do Banco Central');
    expect(result[0].category).toBe(Category.ECONOMY);
  });

  it('should filter out items without a title', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, title: undefined }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result).toHaveLength(0);
  });

  it('should filter out items without contentSnippet and content', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, contentSnippet: undefined, content: undefined }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result).toHaveLength(0);
  });

  it('should return publishedAt as a Date with correct value', async () => {
    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].publishedAt).toBeInstanceOf(Date);
    expect(result[0].publishedAt.toISOString()).toBe('2024-01-01T12:00:00.000Z');
  });

  /**
   * **O feed que declara o fuso errado.** A ESPN escreve a hora de Brasília
   * com o rótulo `EST`, e o `Date` a lia duas horas no futuro — o pipeline das
   * 08:00 escolhia os itens dela antes de todos os outros (11 das 15 fontes do
   * briefing de 01/09/2026). Achado do ensaio de aceitação, Fase 12, M4.
   */
  it('lê a hora de parede no fuso declarado pela configuração, não pelo feed', async () => {
    mockParseString.mockResolvedValue({
      title: 'ESPN',
      items: [{ ...mockItem, pubDate: 'Fri, 25 Sep 2026 17:24:47 EST' }],
    });

    const [fixed] = await fetchFromRss([{ ...sourceWithCategory, pubDateZone: '-03:00' }]);
    const [asDeclared] = await fetchFromRss([sourceWithCategory]);

    expect(fixed!.publishedAt.toISOString()).toBe('2026-09-25T20:24:47.000Z');
    // Sem a configuração, o rótulo do feed vale — e é o erro de duas horas.
    expect(asDeclared!.publishedAt.toISOString()).toBe('2026-09-25T22:24:47.000Z');
  });

  it('should use new Date() when pubDate is missing', async () => {
    const before = new Date();
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, pubDate: undefined }],
    });

    const result = await fetchFromRss([sourceWithCategory]);
    const after = new Date();

    expect(result[0].publishedAt).toBeInstanceOf(Date);
    expect(result[0].publishedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(result[0].publishedAt.getTime()).toBeLessThanOrEqual(after.getTime());
  });

  it('should not block other sources when one source fails', async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        arrayBuffer: () => Promise.reject(new Error('Network error')),
        headers: new Headers({ 'content-type': 'text/xml' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        arrayBuffer: () => Promise.resolve(new TextEncoder().encode('').buffer),
        headers: new Headers({ 'content-type': 'application/xml; charset=UTF-8' }),
      });

    const result = await fetchFromRss([sourceWithCategory, sourceWithoutCategory]);

    expect(result).toHaveLength(1);
    expect(result[0].source).toBe('G1');
  });

  it('should use item.link as sourceUrl when available', async () => {
    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].sourceUrl).toBe('https://g1.globo.com/noticia-teste');
  });

  it('should fall back to source.url when item.link is missing', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, link: undefined }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].sourceUrl).toBe('https://techcrunch.com/feed/');
  });
});

/**
 * **Um desfecho por feed, com o relógio ao lado.** (Fase 11 do plano de
 * observabilidade)
 *
 * Até aqui o provider devolvia só as falhas, e `fetchAll` descobria o feed
 * vazio por subtração. `fetched` e `latencyMs` não existiam em lugar nenhum —
 * a `SourceHealth` os grava, e "a Superinteressante demora 28 s" é o dia
 * anterior ao `ETIMEDOUT`, visível só se alguém medir.
 */
describe('fetchFromRssWithOutcomes — o desfecho por feed', () => {
  it('reports one outcome per source, in the order given, with the item count', async () => {
    mockParseString
      .mockResolvedValueOnce({ title: 'A', items: [mockItem, mockItem] })
      .mockResolvedValueOnce({ title: 'B', items: [] });

    const { items, outcomes } = await fetchFromRssWithOutcomes([
      sourceWithCategory,
      sourceWithoutCategory,
    ]);

    expect(items).toHaveLength(2);
    expect(outcomes).toEqual([
      { source: 'TechCrunch', fetched: 2, latencyMs: expect.any(Number) },
      { source: 'G1', fetched: 0, latencyMs: expect.any(Number) },
    ]);
    expect(outcomes.every((outcome) => !('failure' in outcome))).toBe(true);
  });

  it('carries the exception of the feed that threw, and zero items for it', async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        arrayBuffer: () => Promise.reject(new Error('Network error')),
        headers: new Headers({ 'content-type': 'text/xml' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        arrayBuffer: () => Promise.resolve(new TextEncoder().encode('').buffer),
        headers: new Headers({ 'content-type': 'application/xml; charset=UTF-8' }),
      });

    const { outcomes } = await fetchFromRssWithOutcomes([sourceWithCategory, sourceWithoutCategory]);

    expect(outcomes[0]).toEqual({
      source: 'TechCrunch',
      fetched: 0,
      latencyMs: expect.any(Number),
      failure: 'Network error',
    });
    expect(outcomes[1]).toMatchObject({ source: 'G1', fetched: 1 });
  });

  it('counts the items after the title/content filter, not the raw feed entries', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [mockItem, { ...mockItem, title: undefined }, { ...mockItem, contentSnippet: undefined, content: undefined }],
    });

    const { outcomes } = await fetchFromRssWithOutcomes([sourceWithCategory]);

    expect(outcomes[0]?.fetched).toBe(1);
  });

  it('measures each feed from fetch to parse — including the one that timed out', async () => {
    vi.useFakeTimers();
    try {
      mockFetch
        .mockImplementationOnce(
          () =>
            new Promise((resolve) =>
              setTimeout(
                () =>
                  resolve({
                    ok: true,
                    status: 200,
                    arrayBuffer: () => Promise.resolve(new TextEncoder().encode('').buffer),
                    headers: new Headers({ 'content-type': 'application/xml; charset=UTF-8' }),
                  }),
                400,
              ),
            ),
        )
        .mockImplementationOnce(
          () => new Promise((_, reject) => setTimeout(() => reject(new Error('ETIMEDOUT')), 30_000)),
        );

      const pending = fetchFromRssWithOutcomes([sourceWithCategory, sourceWithoutCategory]);
      await vi.advanceTimersByTimeAsync(30_000);
      const { outcomes } = await pending;

      expect(outcomes[0]?.latencyMs).toBe(400);
      expect(outcomes[1]).toMatchObject({ latencyMs: 30_000, failure: 'ETIMEDOUT' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('logs the latency next to the feed warning, so the slow feed is visible before it times out', async () => {
    const warn = vi.spyOn(baseLogger, 'warn').mockImplementation(() => baseLogger);
    mockParseString.mockResolvedValue({ title: 'Test Feed', items: [] });

    await fetchFromRssWithOutcomes([sourceWithCategory]);

    expect(warn).toHaveBeenCalledWith(
      expect.objectContaining({ feed: 'TechCrunch', latencyMs: expect.any(Number) }),
      '[rss] feed rendeu zero itens',
    );
    warn.mockRestore();
  });
});

/**
 * **A falha rápida de rede ganha uma segunda chance, e a causa fica gravada.**
 * (13.5 do plano de observabilidade, 09/10/2026)
 *
 * Em outubro, cinco feeds falharam com `fetch failed` em 0,8–2,2 s, um ou
 * dois dias cada, nunca dois seguidos — e a coleta saiu degradada em 5 de 9
 * dias. A Veja Saúde passou em 6 de 8: não é bloqueio, é rede. E o
 * `failureReason` dizia só `fetch failed`, porque o undici põe o motivo no
 * `cause`.
 */
describe('fetchFromRssWithOutcomes — a falha rápida de rede', () => {
  const okResponse = () => ({
    ok: true,
    status: 200,
    arrayBuffer: () => Promise.resolve(new TextEncoder().encode('').buffer),
    headers: new Headers({ 'content-type': 'application/xml; charset=UTF-8' }),
  });

  /** A forma exata do undici: `TypeError: fetch failed`, o motivo no `cause`. */
  function undiciFailure(code = 'ECONNRESET') {
    return new TypeError('fetch failed', {
      cause: Object.assign(new Error(`read ${code}`), { code }),
    });
  }

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  async function settle<T>(pending: Promise<T>): Promise<T> {
    await vi.advanceTimersByTimeAsync(10_000);
    return pending;
  }

  it('tenta de novo, uma vez, a falha de rede que veio rápido — e a fonte entra no dia', async () => {
    mockFetch.mockRejectedValueOnce(undiciFailure()).mockResolvedValueOnce(okResponse());

    const { outcomes, items } = await settle(fetchFromRssWithOutcomes([sourceWithCategory]));

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(outcomes[0]).toEqual({ source: 'TechCrunch', fetched: 1, latencyMs: expect.any(Number) });
    expect(items).toHaveLength(1);
  });

  it('espera antes da segunda tentativa, em vez de bater de novo na mesma hora', async () => {
    mockFetch.mockRejectedValueOnce(undiciFailure()).mockResolvedValueOnce(okResponse());

    const pending = fetchFromRssWithOutcomes([sourceWithCategory]);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    await settle(pending);
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('grava a causa do undici, não só "fetch failed"', async () => {
    mockFetch.mockRejectedValue(undiciFailure('ECONNRESET'));

    const { outcomes } = await settle(fetchFromRssWithOutcomes([sourceWithCategory]));

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(outcomes[0]).toMatchObject({ fetched: 0, failure: 'fetch failed (ECONNRESET)' });
  });

  it('sem código no cause, grava a mensagem dele', async () => {
    mockFetch.mockRejectedValue(
      new TypeError('fetch failed', { cause: new Error('other side closed') }),
    );

    const { outcomes } = await settle(fetchFromRssWithOutcomes([sourceWithCategory]));

    expect(outcomes[0]?.failure).toBe('fetch failed: other side closed');
  });

  it('não tenta de novo o prazo estourado — seriam mais 30 s no cron', async () => {
    mockFetch.mockImplementation(
      () =>
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new DOMException('The operation was aborted due to timeout', 'TimeoutError')),
            30_000,
          ),
        ),
    );

    const pending = fetchFromRssWithOutcomes([sourceWithCategory]);
    await vi.advanceTimersByTimeAsync(40_000);
    const { outcomes } = await pending;

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(outcomes[0]?.failure).toMatch(/timeout/);
  });

  it('não tenta de novo a falha de rede lenta — ela não é o espirro que a regra cobre', async () => {
    mockFetch.mockImplementation(
      () => new Promise((_, reject) => setTimeout(() => reject(undiciFailure()), 6_000)),
    );

    const pending = fetchFromRssWithOutcomes([sourceWithCategory]);
    await vi.advanceTimersByTimeAsync(20_000);
    await pending;

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('não tenta de novo o XML que não parseia — a resposta chegou, e repetir dá o mesmo', async () => {
    mockParseString.mockRejectedValue(new Error('Non-whitespace before first tag.'));

    const { outcomes } = await settle(fetchFromRssWithOutcomes([sourceWithCategory]));

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(outcomes[0]?.failure).toBe('Non-whitespace before first tag.');
  });

  it('avisa no log da nova tentativa, com a causa', async () => {
    const warn = vi.spyOn(baseLogger, 'warn').mockImplementation(() => baseLogger);
    mockFetch.mockRejectedValueOnce(undiciFailure('ECONNRESET')).mockResolvedValueOnce(okResponse());

    await settle(fetchFromRssWithOutcomes([sourceWithCategory]));

    expect(warn).toHaveBeenCalledWith(
      expect.objectContaining({ feed: 'TechCrunch', reason: 'fetch failed (ECONNRESET)' }),
      '[rss] falha rápida de rede; nova tentativa',
    );
    warn.mockRestore();
  });
});

describe('extractImageUrl', () => {
  it('should use enclosure url when available', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, enclosure: { url: 'https://example.com/enclosure.jpg' } }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].imageUrl).toBe('https://example.com/enclosure.jpg');
  });

  it('should use media:content url when enclosure is missing (G1 pattern)', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{
        ...mockItem,
        enclosure: undefined,
        mediaContent: { $: { url: 'https://s2-g1.glbimg.com/photo.jpg', medium: 'image' } },
      }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].imageUrl).toBe('https://s2-g1.glbimg.com/photo.jpg');
  });

  it('should use media:thumbnail url when enclosure and media:content are missing (BBC pattern)', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{
        ...mockItem,
        enclosure: undefined,
        mediaThumbnail: { $: { url: 'https://ichef.bbci.co.uk/thumb.jpg', width: '240', height: '135' } },
      }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].imageUrl).toBe('https://ichef.bbci.co.uk/thumb.jpg');
  });

  it('should prefer enclosure over media:content', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{
        ...mockItem,
        enclosure: { url: 'https://example.com/enclosure.jpg' },
        mediaContent: { $: { url: 'https://example.com/media.jpg' } },
      }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].imageUrl).toBe('https://example.com/enclosure.jpg');
  });

  it('should return null when no image source is available', async () => {
    mockParseString.mockResolvedValue({
      title: 'Test Feed',
      items: [{ ...mockItem, enclosure: undefined }],
    });

    const result = await fetchFromRss([sourceWithCategory]);

    expect(result[0].imageUrl).toBeNull();
  });
});

describe('fetchFeedXml encoding', () => {
  /**
   * **Fonte que não rende nada tem de avisar.**
   *
   * `Promise.allSettled` no `fetchFromRss` é o certo — um feed fora do ar não
   * pode derrubar a coleta do dia — mas ele descarta a rejeição sem rastro. A
   * `Reuters` ficou na lista devolvendo **zero itens** até a medição do acervo
   * a expor em 24/08/2026: `feeds.reuters.com` responde NXDOMAIN desde que a
   * Reuters desligou os feeds públicos, e cada execução gastava uma resolução
   * de DNS fadada a falhar sem ninguém ver.
   */
  it('warns when a source fails, instead of swallowing it', async () => {
    // O aviso saía por `console.warn` até a Fase 1 do plano de observabilidade;
    // o que mudou foi o destino, não o fato de a fonte morta avisar.
    const warn = vi.spyOn(baseLogger, 'warn').mockImplementation(() => undefined);
    mockFetch.mockRejectedValue(new Error('getaddrinfo ENOTFOUND'));

    const result = await fetchFromRss([sourceWithCategory]);

    // A coleta continua: uma fonte morta não derruba as outras doze.
    expect(result).toEqual([]);
    expect(warn).toHaveBeenCalledWith(
      expect.objectContaining({ feed: 'TechCrunch', err: expect.any(Error) }),
      expect.stringContaining('falhou'),
    );
    warn.mockRestore();
  });

  it('warns when a source answers with nothing', async () => {
    const warn = vi.spyOn(baseLogger, 'warn').mockImplementation(() => undefined);
    mockFetchResponse();
    mockParseString.mockResolvedValue({ items: [] });

    await fetchFromRss([sourceWithoutCategory]);

    expect(warn).toHaveBeenCalledWith(
      expect.objectContaining({ feed: expect.any(String) }),
      expect.stringContaining('zero itens'),
    );
    warn.mockRestore();
  });

  it('should detect charset from Content-Type header', async () => {
    mockFetchResponse('text/xml; charset=UTF-8', '<?xml version="1.0"?><rss/>');

    await fetchFromRss([sourceWithCategory]);

    // O segundo argumento é o `signal` do prazo por feed (§11.S): sem ele, um
    // feed que aceita a conexão e não responde prende a etapa 1 do pipeline, e
    // com todas as fontes em paralelo basta uma.
    expect(mockFetch).toHaveBeenCalledWith(sourceWithCategory.url, {
      signal: expect.any(AbortSignal),
      headers: expect.objectContaining({ 'user-agent': FEED_USER_AGENT }),
    });
    expect(mockParseString).toHaveBeenCalled();
  });

  /**
   * **A TechCrunch, de 14/11 a 13/12/2026:** 403 com página HTML ao
   * `User-Agent` do undici, e a falha gravada como erro do parser.
   */
  it('identifies itself honestly — the product and where to read about it, never a browser', () => {
    expect(FEED_USER_AGENT).toMatch(/^NewraNews\/\d/);
    expect(FEED_USER_AGENT).toContain('https://newra-news-web.vercel.app/about');
    expect(FEED_USER_AGENT).not.toMatch(/Mozilla|Chrome|Safari|Gecko/);
  });

  it('names an HTTP refusal as one, and never hands the error page to the parser', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 403,
      statusText: 'Forbidden',
      arrayBuffer: () => Promise.resolve(new TextEncoder().encode('<!DOCTYPE html><html>blocked</html>').buffer),
      headers: new Headers({ 'content-type': 'text/html; charset=UTF-8' }),
    });

    const { outcomes } = await fetchFromRssWithOutcomes([sourceWithCategory]);

    expect(outcomes[0]).toEqual(expect.objectContaining({ fetched: 0, failure: 'HTTP 403 Forbidden' }));
    expect(mockParseString).not.toHaveBeenCalled();
  });

  it('should detect charset from XML declaration when Content-Type has no charset', async () => {
    const xmlDecl = '<?xml version="1.0" encoding="ISO-8859-1" ?>';
    const xmlBytes = new TextEncoder().encode(xmlDecl);

    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      arrayBuffer: () => Promise.resolve(xmlBytes.buffer),
      headers: new Headers({ 'content-type': 'text/xml' }),
    });

    await fetchFromRss([sourceWithCategory]);

    expect(mockParseString).toHaveBeenCalled();
  });

  it('should default to UTF-8 when no charset info is available', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      arrayBuffer: () => Promise.resolve(new TextEncoder().encode('<rss/>').buffer),
      headers: new Headers({ 'content-type': 'text/xml' }),
    });

    await fetchFromRss([sourceWithCategory]);

    expect(mockParseString).toHaveBeenCalled();
  });

  it('should give Content-Type charset priority over XML declaration', async () => {
    const xml = '<?xml version="1.0" encoding="ISO-8859-1" ?><rss/>';
    mockFetchResponse('text/xml; charset=utf-8', xml);

    await fetchFromRss([sourceWithCategory]);

    expect(mockParseString).toHaveBeenCalled();
  });
});

describe('parsePubDate — o fuso que o feed declara errado', () => {
  const NOW = new Date('2026-09-25T20:30:00.000Z');

  it('sem configuração, o rótulo do feed vale', () => {
    expect(parsePubDate('Fri, 25 Sep 2026 17:24:47 EST', undefined, NOW).toISOString()).toBe('2026-09-25T22:24:47.000Z');
  });

  it('com configuração, a hora de parede é lida no fuso dela', () => {
    expect(parsePubDate('Fri, 25 Sep 2026 17:24:47 EST', '-03:00', NOW).toISOString()).toBe('2026-09-25T20:24:47.000Z');
    expect(parsePubDate('5 Sep 2026 07:02 GMT', '-03:00', NOW).toISOString()).toBe('2026-09-05T10:02:00.000Z');
  });

  it('fora da forma RFC 822, cai no Date de sempre em vez de inventar uma data', () => {
    expect(parsePubDate('2026-09-25T20:00:00Z', '-03:00', NOW).toISOString()).toBe('2026-09-25T20:00:00.000Z');
  });

  it('sem pubDate, é agora', () => {
    expect(parsePubDate(undefined, '-03:00', NOW)).toBe(NOW);
  });

  it('todo pubDateZone configurado é um deslocamento ±hh:mm, e a ESPN tem o dela', () => {
    for (const source of rssSources.filter((s) => s.pubDateZone !== undefined)) {
      expect(source.pubDateZone, source.name).toMatch(/^[+-]\d{2}:\d{2}$/);
    }
    expect(rssSources.find((s) => s.name === 'ESPN Brasil')?.pubDateZone).toBe('-03:00');
  });
});
