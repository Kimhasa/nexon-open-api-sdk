import { createServer } from 'node:http';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, beforeEach, describe, it, expect, vi } from 'vitest';
import { http, HttpResponse, passthrough } from 'msw';
import { server } from '../../mocks/server.js';
import { HttpClient } from '../../../src/core/http/HttpClient.js';
import { NexonError } from '../../../src/core/errors/NexonError.js';
import { NexonRateLimitError } from '../../../src/core/errors/NexonRateLimitError.js';
import { NexonAuthError } from '../../../src/core/errors/NexonAuthError.js';
import { NexonServerError } from '../../../src/core/errors/NexonServerError.js';
import { NexonMaintenanceError } from '../../../src/core/errors/NexonMaintenanceError.js';
import { NexonBadRequestError } from '../../../src/core/errors/NexonBadRequestError.js';

const TEST_URL = 'https://test-api.example.com/test';
const TEST_API_KEY = 'test-api-key-123';

const createClient = (overrides: Record<string, unknown> = {}): HttpClient =>
  new HttpClient({ apiKey: TEST_API_KEY, ...overrides });

describe('HttpClient', () => {
  describe('apiKey 검증', () => {
    it.each([
      ['누락 (undefined)', undefined],
      ['빈 문자열', ''],
      ['공백뿐인 문자열', '   '],
    ])('apiKey 가 %s 이면 NexonBadRequestError(OPENAPI00004)를 던진다', (_label, apiKey) => {
      let caught: unknown;
      try {
        new HttpClient({ apiKey: apiKey as string });
      } catch (err) {
        caught = err;
      }
      expect(caught).toBeInstanceOf(NexonBadRequestError);
      expect((caught as NexonBadRequestError).code).toBe('OPENAPI00004');
      expect((caught as NexonBadRequestError).message).toContain('API Key가 비어 있습니다');
      expect((caught as NexonBadRequestError).message).toContain('--env-file=.env');
    });

    it('앞뒤 공백이 섞인 API Key는 다듬지 않고 그대로 보낸다', async () => {
      let sentKey: string | null = null;
      server.use(
        http.get(TEST_URL, ({ request }) => {
          sentKey = request.headers.get('x-nxopen-api-key');
          return HttpResponse.json({});
        }),
      );

      await new HttpClient({ apiKey: 'key-with-inner space' }).get(TEST_URL);

      expect(sentKey).toBe('key-with-inner space');
    });
  });

  describe('503 점검 응답', () => {
    it('OPENAPI00011 은 재시도 뒤 NexonMaintenanceError 로 분류된다', async () => {
      let calls = 0;
      server.use(
        http.get(TEST_URL, () => {
          calls++;
          return HttpResponse.json(
            { error: { name: 'OPENAPI00011', message: 'Under maintenance' } },
            { status: 503 },
          );
        }),
      );

      const client = createClient({ maxRetries: 1, retryBaseDelayMs: 1 });
      const err: unknown = await client.get(TEST_URL).catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonMaintenanceError);
      expect(err).toBeInstanceOf(NexonServerError);
      expect((err as NexonMaintenanceError).status).toBe(503);
      expect((err as NexonMaintenanceError).nexonMessage).toBe('Under maintenance');
      expect(calls).toBe(2); // 최초 1회 + 재시도 1회
    });
  });

  describe('성공적인 요청', () => {
    it('JSON 응답을 파싱하여 반환한다', async () => {
      server.use(http.get(TEST_URL, () => HttpResponse.json({ name: 'test', value: 42 })));

      const client = createClient();
      const result = await client.get<{ name: string; value: number }>(TEST_URL);

      expect(result).toEqual({ name: 'test', value: 42 });
    });

    it('x-nxopen-api-key 헤더를 자동 주입한다', async () => {
      let capturedHeaders: Headers | undefined;
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedHeaders = request.headers;
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient();
      await client.get(TEST_URL);

      expect(capturedHeaders?.get('x-nxopen-api-key')).toBe(TEST_API_KEY);
    });

    it('쿼리 파라미터를 URL에 추가한다', async () => {
      let capturedUrl = '';
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedUrl = request.url;
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient();
      await client.get(TEST_URL, { ocid: 'abc123', date: '2024-01-15' });

      const url = new URL(capturedUrl);
      expect(url.searchParams.get('ocid')).toBe('abc123');
      expect(url.searchParams.get('date')).toBe('2024-01-15');
    });

    it('undefined 값의 파라미터는 제거한다', async () => {
      let capturedUrl = '';
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedUrl = request.url;
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient();
      await client.get(TEST_URL, { ocid: 'abc', date: undefined });

      const url = new URL(capturedUrl);
      expect(url.searchParams.get('ocid')).toBe('abc');
      expect(url.searchParams.has('date')).toBe(false);
    });

    it('null 값의 파라미터도 제거한다 (문자열 "null" 로 보내지 않는다)', async () => {
      let capturedUrl = '';
      const onRequest = vi.fn();
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedUrl = request.url;
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient({ logger: { onRequest } });
      await client.get(TEST_URL, { ocid: 'abc', date: null, page: 0, exact: false });

      const url = new URL(capturedUrl);
      expect(url.searchParams.get('ocid')).toBe('abc');
      expect(url.searchParams.has('date')).toBe(false);
      // 0 과 false 는 값이 있는 것이므로 그대로 보낸다
      expect(url.searchParams.get('page')).toBe('0');
      expect(url.searchParams.get('exact')).toBe('false');
      expect(onRequest.mock.calls[0]?.[0]).toMatchObject({
        params: { ocid: 'abc', page: '0', exact: 'false' },
      });
    });

    it('남는 파라미터가 없으면 쿼리 없이 요청한다', async () => {
      let capturedUrl = '';
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedUrl = request.url;
          return HttpResponse.json({ ok: true });
        }),
      );

      await createClient().get(TEST_URL, { date: null, cursor: undefined });

      expect(capturedUrl).toBe(TEST_URL);
    });
  });

  describe('성공 응답의 본문을 읽지 못할 때', () => {
    it.each([
      ['HTML 본문', '<html><body>점검 중</body></html>'],
      ['빈 본문', ''],
    ])('200 응답이 %s 이면 status 와 원인을 담은 NexonError 를 던진다', async (_label, body) => {
      const handler = vi.fn(() => new HttpResponse(body, { status: 200 }));
      server.use(http.get(TEST_URL, handler));

      const err: unknown = await createClient({ retryBaseDelayMs: 1 })
        .get(TEST_URL)
        .catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonError);
      expect((err as NexonError).constructor).toBe(NexonError);
      expect((err as NexonError).status).toBe(200);
      expect((err as NexonError).message).toContain('JSON');
      expect((err as NexonError).message).toContain('→');
      expect((err as NexonError).cause).toBeInstanceOf(SyntaxError);
      // 서버가 정상 응답이라고 답한 것이므로 다시 부르지 않는다
      expect(handler).toHaveBeenCalledOnce();
    });

    describe('실제 연결에서', () => {
      // MSW 가 만든 응답은 타임아웃 신호가 본문 읽기까지 전달되지 않는다.
      // 그래서 이 묶음만 로컬 서버를 띄우고 MSW 는 그대로 통과시킨다.
      let slowServer: Server;
      let origin = '';

      beforeAll(async () => {
        slowServer = createServer((request, response) => {
          if (request.url === '/slow-body') {
            // 헤더와 본문 앞부분만 보내고 끝내지 않는다
            response.writeHead(200, { 'Content-Type': 'application/json' });
            response.write('{"ok":');
          } else if (request.url === '/cut-body') {
            response.writeHead(200, { 'Content-Type': 'application/json' });
            response.write('{"ok":');
            setTimeout(() => response.destroy(), 20);
          }
          // 그 밖의 경로는 헤더도 보내지 않는다
        });
        await new Promise<void>((resolve) => slowServer.listen(0, '127.0.0.1', resolve));
        origin = `http://127.0.0.1:${(slowServer.address() as AddressInfo).port}`;
      });

      beforeEach(() => {
        server.use(http.get(`${origin}/*`, () => passthrough()));
      });

      afterAll(async () => {
        slowServer.closeAllConnections();
        await new Promise((resolve) => slowServer.close(resolve));
      });

      it('헤더는 왔지만 본문 전송이 timeoutMs 를 넘기면 타임아웃 NexonError 를 던진다', async () => {
        const onResponse = vi.fn();
        const err: unknown = await createClient({ timeoutMs: 150, logger: { onResponse } })
          .get(`${origin}/slow-body`)
          .catch((e: unknown) => e);

        // 헤더는 받았으므로 응답은 200 으로 기록된다
        expect(onResponse.mock.calls[0]?.[0]).toHaveProperty('status', 200);
        expect(err).toBeInstanceOf(NexonError);
        expect((err as NexonError).message).toContain('요청 타임아웃 (150ms)');
        expect((err as NexonError).message).toContain('timeoutMs');
        expect((err as NexonError).status).toBeUndefined();
        expect((err as NexonError).cause).toHaveProperty('name', 'TimeoutError');
      });

      it('본문을 받는 중에 연결이 끊기면 네트워크 오류 NexonError 를 던진다', async () => {
        const err: unknown = await createClient({ timeoutMs: 2_000 })
          .get(`${origin}/cut-body`)
          .catch((e: unknown) => e);

        expect(err).toBeInstanceOf(NexonError);
        expect((err as NexonError).message).toContain('네트워크 오류');
        expect((err as NexonError).status).toBeUndefined();
      });

      it('헤더가 timeoutMs 안에 오지 않으면 타임아웃 NexonError 를 던진다', async () => {
        const err: unknown = await createClient({ timeoutMs: 100 })
          .get(`${origin}/no-response`)
          .catch((e: unknown) => e);

        expect(err).toBeInstanceOf(NexonError);
        expect((err as NexonError).message).toContain('요청 타임아웃 (100ms)');
        expect((err as NexonError).status).toBeUndefined();
      });
    });

    it('본문을 읽지 못한 요청도 Response 인터셉터와 로거에는 200 으로 기록된다', async () => {
      server.use(http.get(TEST_URL, () => new HttpResponse('not json', { status: 200 })));
      const onResponse = vi.fn();
      const client = createClient({ logger: { onResponse } });

      await expect(client.get(TEST_URL)).rejects.toThrow(NexonError);
      expect(onResponse).toHaveBeenCalledOnce();
      expect(onResponse.mock.calls[0]?.[0]).toHaveProperty('status', 200);
    });
  });

  describe('기본 디버그 로거', () => {
    it('요청과 응답 검증 경고의 URL에서 식별자를 가리고 캐릭터명은 유지한다', async () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const ocid = '0123456789abcdef'.repeat(4);
      const characterName = '메이플용사';
      const matchingRequest = vi.fn(({ request }: { request: Request }) => {
        const query = new URL(request.url).searchParams;
        expect(query.get('ocid')).toBe(ocid);
        expect(query.get('character_name')).toBe(characterName);
        return HttpResponse.json({});
      });
      server.use(http.get(TEST_URL, matchingRequest));

      try {
        const client = createClient({ debug: true, responseValidation: true });
        await client.get(
          TEST_URL,
          { ocid, character_name: characterName },
          { expectedKeys: { character_name: 'string' } },
        );

        // 로그는 사람이 읽기 쉽게 퍼센트 인코딩을 풀어 보여 준다
        const query = `ocid=01234567…&character_name=${characterName}`;
        expect(matchingRequest).toHaveBeenCalledOnce();
        expect(debug).toHaveBeenCalledWith(`[nexon-sdk] → GET ${TEST_URL}?${query}`);
        expect(warn).toHaveBeenCalledWith(
          expect.stringContaining(`Response shape mismatch for ${TEST_URL}?${query}`),
        );
        expect(debug.mock.calls.flat().join(' ')).not.toContain(ocid);
        expect(warn.mock.calls.flat().join(' ')).not.toContain(ocid);
      } finally {
        debug.mockRestore();
        warn.mockRestore();
      }
    });
  });

  describe('debug 와 logger 를 함께 줄 때', () => {
    it('사용자가 준 함수는 그 이벤트의 기본 출력을 대신하고 나머지는 기본 디버그 출력을 쓴다', async () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const onResponseShapeMismatch = vi.fn();
      server.use(http.get(TEST_URL, () => HttpResponse.json({ unexpected: 1 })));

      try {
        const client = createClient({
          debug: true,
          responseValidation: true,
          logger: { onResponseShapeMismatch },
        });
        await client.get(TEST_URL, undefined, { expectedKeys: { ouid: 'string' } });

        expect(onResponseShapeMismatch).toHaveBeenCalledOnce();
        expect(onResponseShapeMismatch.mock.calls[0]?.[0]).toMatchObject({
          missingKeys: ['ouid'],
          unexpectedKeys: ['unexpected'],
        });
        // 사용자가 받은 이벤트는 콘솔에 다시 찍지 않는다
        expect(warn).not.toHaveBeenCalled();
        // 사용자가 주지 않은 요청과 응답 이벤트는 기본 디버그 출력을 쓴다
        expect(debug).toHaveBeenCalledWith(`[nexon-sdk] → GET ${TEST_URL}`);
        expect(debug).toHaveBeenCalledWith(
          expect.stringMatching(/^\[nexon-sdk\] ← 200 \(\d+ms\)$/),
        );
      } finally {
        debug.mockRestore();
        warn.mockRestore();
      }
    });

    it('값이 비어 있는 logger 항목은 기본 디버그 출력을 지우지 않는다', async () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
      const onResponse = vi.fn();
      server.use(http.get(TEST_URL, () => HttpResponse.json({ ok: true })));

      try {
        const client = createClient({ debug: true, logger: { onRequest: undefined, onResponse } });
        await client.get(TEST_URL);

        expect(debug.mock.calls).toEqual([[`[nexon-sdk] → GET ${TEST_URL}`]]);
        expect(onResponse).toHaveBeenCalledOnce();
      } finally {
        debug.mockRestore();
      }
    });

    it('클래스 인스턴스로 만든 logger 도 메서드와 this 를 그대로 쓴다', async () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
      class RetryCounter {
        retries = 0;
        onRetry(): void {
          this.retries += 1;
        }
      }
      const counter = new RetryCounter();
      let calls = 0;
      server.use(
        http.get(TEST_URL, () => {
          calls += 1;
          return calls === 1
            ? HttpResponse.json({ error: { name: 'OPENAPI00007', message: 'x' } }, { status: 429 })
            : HttpResponse.json({ ok: true });
        }),
      );

      try {
        const client = createClient({ debug: true, retryBaseDelayMs: 1, logger: counter });
        await client.get(TEST_URL);

        expect(counter.retries).toBe(1);
        // 재시도 이벤트는 사용자가 받았으므로 기본 출력에는 요청과 응답만 남는다
        expect(debug.mock.calls.flat().join('\n')).not.toContain('retry');
        expect(debug).toHaveBeenCalledWith(`[nexon-sdk] → GET ${TEST_URL}`);
      } finally {
        debug.mockRestore();
      }
    });

    it('debug 가 꺼져 있으면 사용자 logger 만 쓴다', async () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
      const onRequest = vi.fn();
      server.use(http.get(TEST_URL, () => HttpResponse.json({ ok: true })));

      try {
        await createClient({ debug: false, logger: { onRequest } }).get(TEST_URL);

        expect(onRequest).toHaveBeenCalledOnce();
        expect(debug).not.toHaveBeenCalled();
      } finally {
        debug.mockRestore();
      }
    });
  });

  describe('에러 처리', () => {
    it('403 응답 시 NexonAuthError를 던진다', async () => {
      server.use(
        http.get(TEST_URL, () =>
          HttpResponse.json(
            { error: { name: 'OPENAPI00002', message: 'Invalid API key' } },
            { status: 403 },
          ),
        ),
      );

      const client = createClient({ maxRetries: 0 });
      await expect(client.get(TEST_URL)).rejects.toThrow(NexonAuthError);
    });

    it('HTTP 400의 OPENAPI00006은 재시도 없이 조회하려던 게임의 API Key를 확인하도록 안내한다', async () => {
      const url = 'https://open.api.nexon.com/tfd/v1/id';
      const handler = vi.fn(() =>
        HttpResponse.json(
          { error: { name: 'OPENAPI00006', message: 'Invalid game or path' } },
          { status: 400 },
        ),
      );
      server.use(http.get(url, handler));

      const client = createClient({ maxRetries: 2, retryBaseDelayMs: 1 });
      const err: unknown = await client.get(url, { user_name: 'example' }).catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonAuthError);
      expect(err).toMatchObject({
        status: 400,
        code: 'OPENAPI00006',
        nexonMessage: 'Invalid game or path',
        message: expect.stringContaining('퍼스트 디센던트용 애플리케이션'),
      });
      expect(handler).toHaveBeenCalledOnce();
    });

    it('500 응답 시 NexonServerError를 던진다', async () => {
      server.use(
        http.get(TEST_URL, () =>
          HttpResponse.json(
            { error: { name: 'OPENAPI00001', message: 'Server error' } },
            { status: 500 },
          ),
        ),
      );

      const client = createClient({ maxRetries: 0 });
      await expect(client.get(TEST_URL)).rejects.toThrow(NexonServerError);
    });

    it('JSON 아닌 에러 응답도 처리한다', async () => {
      server.use(
        http.get(TEST_URL, () => new HttpResponse('Internal Server Error', { status: 500 })),
      );

      const client = createClient({ maxRetries: 0 });
      await expect(client.get(TEST_URL)).rejects.toThrow(NexonError);
    });

    it('넥슨 에러 코드가 없는 502 JSON 응답은 재시도 후 NexonServerError를 던진다', async () => {
      const handler = vi.fn(() => HttpResponse.json({ message: 'Bad Gateway' }, { status: 502 }));
      server.use(http.get(TEST_URL, handler));

      const client = createClient({ maxRetries: 1, retryBaseDelayMs: 1 });
      await expect(client.get(TEST_URL)).rejects.toThrow(NexonServerError);
      expect(handler).toHaveBeenCalledTimes(2);
    });
  });

  describe('재시도', () => {
    it('429 응답 시 재시도한다', async () => {
      let callCount = 0;
      server.use(
        http.get(TEST_URL, () => {
          callCount++;
          if (callCount < 3) {
            return HttpResponse.json(
              { error: { name: 'OPENAPI00007', message: 'Rate limit' } },
              { status: 429 },
            );
          }
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient({ retryBaseDelayMs: 10 });
      const result = await client.get<{ ok: boolean }>(TEST_URL);

      expect(result).toEqual({ ok: true });
      expect(callCount).toBe(3);
    });

    it('maxRetries 초과 시 NexonRateLimitError를 던진다', async () => {
      server.use(
        http.get(TEST_URL, () =>
          HttpResponse.json(
            { error: { name: 'OPENAPI00007', message: 'Rate limit' } },
            { status: 429 },
          ),
        ),
      );

      const client = createClient({ maxRetries: 1, retryBaseDelayMs: 10 });
      await expect(client.get(TEST_URL)).rejects.toThrow(NexonRateLimitError);
    });

    it('500 응답 뒤 재시도에 성공하면 응답을 반환한다', async () => {
      let callCount = 0;
      server.use(
        http.get(TEST_URL, () => {
          callCount++;
          if (callCount === 1) {
            return HttpResponse.json(
              { error: { name: 'OPENAPI00001', message: 'Server error' } },
              { status: 500 },
            );
          }
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient({ maxRetries: 1, retryBaseDelayMs: 1 });
      await expect(client.get(TEST_URL)).resolves.toEqual({ ok: true });
      expect(callCount).toBe(2);
    });

    it.each(['OPENAPI00003', 'OPENAPI00004'])('400 %s는 재시도하지 않는다', async (code) => {
      let callCount = 0;
      server.use(
        http.get(TEST_URL, () => {
          callCount++;
          return HttpResponse.json(
            { error: { name: code, message: 'Bad request' } },
            { status: 400 },
          );
        }),
      );

      const client = createClient({ retryBaseDelayMs: 10 });
      await expect(client.get(TEST_URL)).rejects.toThrow();
      expect(callCount).toBe(1);
    });
  });

  describe('Retry-After 헤더', () => {
    const respondWith = (status: number, retryAfter: string): (() => Response) => {
      const name = status === 429 ? 'OPENAPI00007' : 'OPENAPI00011';
      return () =>
        HttpResponse.json(
          { error: { name, message: 'Raw server text' } },
          { status, headers: { 'Retry-After': retryAfter } },
        );
    };
    const httpDate = (offsetMs: number): string => new Date(Date.now() + offsetMs).toUTCString();

    it('초 숫자를 밀리초로 바꿔 NexonRateLimitError.retryAfterMs 에 담는다', async () => {
      server.use(http.get(TEST_URL, respondWith(429, '2')));

      const err: unknown = await createClient({ maxRetries: 0 })
        .get(TEST_URL)
        .catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonRateLimitError);
      expect((err as NexonRateLimitError).retryAfterMs).toBe(2000);
    });

    it('HTTP 날짜 형식이면 그 시각까지 남은 시간을 담는다', async () => {
      server.use(http.get(TEST_URL, respondWith(429, httpDate(60_000))));

      const err: unknown = await createClient({ maxRetries: 0 })
        .get(TEST_URL)
        .catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonRateLimitError);
      const { retryAfterMs } = err as NexonRateLimitError;
      // HTTP 날짜는 초 단위라 1초까지 짧아질 수 있다
      expect(retryAfterMs).toBeGreaterThan(58_000);
      expect(retryAfterMs).toBeLessThanOrEqual(60_000);
    });

    it('이미 지난 HTTP 날짜는 기다리지 않고 재시도한다', async () => {
      const handler = vi.fn(respondWith(429, httpDate(-60_000)));
      server.use(http.get(TEST_URL, handler));
      const onRetry = vi.fn();

      const client = createClient({ maxRetries: 2, retryBaseDelayMs: 60_000 });
      client.addRetryInterceptor(onRetry);
      const err: unknown = await client.get(TEST_URL).catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonRateLimitError);
      expect((err as NexonRateLimitError).retryAfterMs).toBe(0);
      expect(onRetry.mock.calls.map(([info]) => (info as { waitMs: number }).waitMs)).toEqual([
        0, 0,
      ]);
      expect(handler).toHaveBeenCalledTimes(3);
    });

    it.each([
      ['날짜가 아닌 글자', 'soon'],
      ['음수', '-5'],
      ['시간대가 없는 날짜', '2026-12-25 00:00:00'],
    ])(
      '읽을 수 없는 값(%s)이면 기본 백오프로 재시도하고 retryAfterMs 는 undefined 다',
      async (_label, retryAfter) => {
        const handler = vi.fn(respondWith(429, retryAfter));
        server.use(http.get(TEST_URL, handler));
        const onRetry = vi.fn();

        const client = createClient({ maxRetries: 2, retryBaseDelayMs: 4, logger: { onRetry } });
        const err: unknown = await client.get(TEST_URL).catch((e: unknown) => e);

        expect(err).toBeInstanceOf(NexonRateLimitError);
        expect((err as NexonRateLimitError).retryAfterMs).toBeUndefined();
        const waits = onRetry.mock.calls.map(([info]) => (info as { waitMs: number }).waitMs);
        // 지수 백오프: 4 * 2^(n-1) 에 0~4ms 를 더한 값
        expect(waits).toHaveLength(2);
        expect(waits[0]).toBeGreaterThanOrEqual(4);
        expect(waits[0]).toBeLessThanOrEqual(8);
        expect(waits[1]).toBeGreaterThanOrEqual(8);
        expect(waits[1]).toBeLessThanOrEqual(12);
        expect(handler).toHaveBeenCalledTimes(3);
      },
    );

    it.each([
      ['초 숫자', '3600', 3_600_000],
      ['HTTP 날짜', httpDate(3_600_000), 3_600_000],
      ['아주 큰 초 숫자', '99999999999', 99_999_999_999_000],
    ])('60초보다 긴 %s 는 기다리지 않고 바로 에러를 던진다', async (_name, header, expected) => {
      const handler = vi.fn(respondWith(429, header));
      server.use(http.get(TEST_URL, handler));
      const onRetry = vi.fn();

      const client = createClient({ maxRetries: 3 });
      client.addRetryInterceptor(onRetry);
      const err: unknown = await client.get(TEST_URL).catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonRateLimitError);
      // HTTP 날짜는 초 단위로 잘리고 테스트가 도는 동안에도 시간이 흐른다
      const { retryAfterMs = 0 } = err as NexonRateLimitError;
      expect(retryAfterMs).toBeLessThanOrEqual(expected);
      expect(retryAfterMs).toBeGreaterThan(expected - 30_000);
      expect(handler).toHaveBeenCalledOnce();
      expect(onRetry).not.toHaveBeenCalled();
    });

    it('503 응답의 Retry-After 도 대기 시간으로 쓰고 에러 분류는 그대로다', async () => {
      const handler = vi.fn(respondWith(503, '0'));
      server.use(http.get(TEST_URL, handler));
      const onRetry = vi.fn();

      const client = createClient({ maxRetries: 1, retryBaseDelayMs: 60_000 });
      client.addRetryInterceptor(onRetry);
      const err: unknown = await client.get(TEST_URL).catch((e: unknown) => e);

      expect(err).toBeInstanceOf(NexonMaintenanceError);
      expect(onRetry.mock.calls[0]?.[0]).toHaveProperty('waitMs', 0);
      expect(handler).toHaveBeenCalledTimes(2);
    });
  });

  describe('인터셉터', () => {
    it('Request 인터셉터가 실행된다', async () => {
      const interceptor = vi.fn((info) => ({
        ...info,
        headers: { ...info.headers, 'X-Custom': 'test' },
      }));

      let capturedHeaders: Headers | undefined;
      server.use(
        http.get(TEST_URL, ({ request }) => {
          capturedHeaders = request.headers;
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient();
      client.addRequestInterceptor(interceptor);
      await client.get(TEST_URL);

      expect(interceptor).toHaveBeenCalledOnce();
      expect(capturedHeaders?.get('X-Custom')).toBe('test');
    });

    it('Response 인터셉터가 실행된다', async () => {
      const interceptor = vi.fn();
      server.use(http.get(TEST_URL, () => HttpResponse.json({ ok: true })));

      const client = createClient();
      client.addResponseInterceptor(interceptor);
      await client.get(TEST_URL);

      expect(interceptor).toHaveBeenCalledOnce();
      expect(interceptor.mock.calls[0]?.[0]).toHaveProperty('status', 200);
    });
  });

  describe('요청별 옵션 (headers)', () => {
    const captureHeaders = (): (() => Headers) => {
      let captured: Headers | undefined;
      server.use(
        http.get(TEST_URL, ({ request }) => {
          captured = request.headers;
          return HttpResponse.json({ ok: true });
        }),
      );
      return () => {
        if (!captured) throw new Error('요청이 기록되지 않았습니다');
        return captured;
      };
    };

    it('옵션 없이 호출하면 기본 헤더만 보낸다', async () => {
      const headers = captureHeaders();
      await createClient().get(TEST_URL, { key: 'value' }, undefined);

      expect(headers().get('x-nxopen-api-key')).toBe(TEST_API_KEY);
      expect(headers().get('accept')).toBe('application/json');
      expect(headers().get('x-extra')).toBeNull();
    });

    it('빈 옵션 객체는 기본 동작과 같다', async () => {
      const headers = captureHeaders();
      await createClient().get(TEST_URL, undefined, undefined, {});

      expect(headers().get('x-nxopen-api-key')).toBe(TEST_API_KEY);
      expect(headers().get('accept')).toBe('application/json');
    });

    it('헤더를 추가하고 기본 헤더는 유지한다', async () => {
      const headers = captureHeaders();
      await createClient().get(TEST_URL, undefined, undefined, { headers: { 'X-Extra': 'one' } });

      expect(headers().get('x-extra')).toBe('one');
      expect(headers().get('x-nxopen-api-key')).toBe(TEST_API_KEY);
    });

    it('같은 이름의 기본 헤더를 덮어쓴다 (대소문자 무시)', async () => {
      const headers = captureHeaders();
      await createClient().get(TEST_URL, undefined, undefined, {
        headers: { 'X-NXOPEN-API-KEY': 'other-key', accept: 'text/plain' },
      });

      // 표기가 다른 두 헤더가 함께 나가면 fetch가 값을 "a, b"로 합친다
      expect(headers().get('x-nxopen-api-key')).toBe('other-key');
      expect(headers().get('accept')).toBe('text/plain');
    });

    it('undefined 값은 기본 헤더를 제거한다', async () => {
      const headers = captureHeaders();
      await createClient().get(TEST_URL, undefined, undefined, {
        headers: { 'x-nxopen-api-key': undefined, 'x-nxopen-legacy-api-key': 'legacy-key' },
      });

      expect(headers().get('x-nxopen-api-key')).toBeNull();
      expect(headers().get('x-nxopen-legacy-api-key')).toBe('legacy-key');
      expect(headers().get('accept')).toBe('application/json');
    });

    it('요청별 헤더는 다음 요청에 남지 않는다', async () => {
      const client = createClient();
      const first = captureHeaders();
      await client.get(TEST_URL, undefined, undefined, {
        headers: { 'x-nxopen-api-key': undefined, 'X-Extra': 'one' },
      });
      expect(first().get('x-nxopen-api-key')).toBeNull();

      const second = captureHeaders();
      await client.get(TEST_URL);
      expect(second().get('x-nxopen-api-key')).toBe(TEST_API_KEY);
      expect(second().get('x-extra')).toBeNull();
    });

    it('Request 인터셉터와 로거가 병합된 헤더를 받는다', async () => {
      const headers = captureHeaders();
      const seenByInterceptor: Array<Record<string, string>> = [];
      const onRequest = vi.fn();
      const client = createClient({ logger: { onRequest } });
      client.addRequestInterceptor((req) => {
        seenByInterceptor.push(req.headers);
        return { ...req, headers: { ...req.headers, 'X-From-Interceptor': 'yes' } };
      });

      await client.get(TEST_URL, undefined, undefined, {
        headers: { 'x-nxopen-api-key': undefined, 'X-Extra': 'one' },
      });

      expect(seenByInterceptor).toEqual([{ Accept: 'application/json', 'X-Extra': 'one' }]);
      expect(onRequest).toHaveBeenCalledOnce();
      expect(headers().get('x-from-interceptor')).toBe('yes');
      expect(headers().get('x-extra')).toBe('one');
    });

    it('재시도할 때도 같은 요청별 헤더를 보낸다', async () => {
      const seen: Array<string | null> = [];
      const onRetry = vi.fn();
      server.use(
        http.get(TEST_URL, ({ request }) => {
          seen.push(request.headers.get('x-extra'));
          if (seen.length === 1) {
            return HttpResponse.json(
              { error: { name: 'OPENAPI00007', message: 'Too Many Requests' } },
              { status: 429 },
            );
          }
          return HttpResponse.json({ ok: true });
        }),
      );

      const client = createClient({ retryBaseDelayMs: 1 });
      client.addRetryInterceptor(onRetry);
      const result = await client.get(TEST_URL, undefined, undefined, {
        headers: { 'X-Extra': 'one' },
      });

      expect(result).toEqual({ ok: true });
      expect(seen).toEqual(['one', 'one']);
      expect(onRetry).toHaveBeenCalledOnce();
    });

    it('shape 검증도 그대로 적용된다', async () => {
      server.use(http.get(TEST_URL, () => HttpResponse.json({ unexpected: 1 })));
      const onResponseShapeMismatch = vi.fn();
      const client = createClient({
        responseValidation: true,
        logger: { onResponseShapeMismatch },
      });

      await client.get(
        TEST_URL,
        undefined,
        { expectedKeys: { ouid: 'string' } },
        { headers: { 'X-Extra': 'one' } },
      );

      expect(onResponseShapeMismatch).toHaveBeenCalledOnce();
    });
  });
});
