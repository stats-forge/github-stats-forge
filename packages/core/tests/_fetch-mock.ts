import type { FetchLike } from '@stats-forge/card-kit';

import type { GraphQLResponse } from '../src/common/http.ts';

/** A request the mock was asked to send, as the assertions read it back. */
interface MockRequest {
  url: string;
  method: string;
  /** Request body, `undefined` for a GET. */
  data: string | undefined;
}

/** What a handler answers with, in the order `[status, body, headers]`. */
type ReplyResult = [number, unknown?, (Record<string, string> | undefined)?];

type ReplyFn = (request: MockRequest) => ReplyResult | Promise<ReplyResult>;

/** A string matches the whole URL; a regexp is tested against it; `undefined` matches anything. */
type Matcher = string | RegExp | undefined;

interface Handler {
  method: string | undefined;
  matcher: Matcher;
  reply: ReplyFn;
  once: boolean;
}

const matches = (handler: Handler, request: MockRequest): boolean => {
  if (handler.method !== undefined && handler.method !== request.method) {
    return false;
  }
  if (handler.matcher === undefined) {
    return true;
  }
  return typeof handler.matcher === 'string'
    ? handler.matcher === request.url
    : handler.matcher.test(request.url);
};

/** Registers what one matcher answers with. Every method returns the mock, so calls chain. */
interface Registrar {
  reply: {
    (status: number, body?: unknown, headers?: Record<string, string>): FetchMock;
    (fn: ReplyFn): FetchMock;
  };
  replyOnce: {
    (status: number, body?: unknown, headers?: Record<string, string>): FetchMock;
    (fn: ReplyFn): FetchMock;
  };
  networkError: () => FetchMock;
}

/** Turns either `reply` form — a status plus a body, or a function — into one reply function. */
const asReplyFn =
  (statusOrFn: number | ReplyFn, body: unknown, headers?: Record<string, string>): ReplyFn =>
  async (request) =>
    typeof statusOrFn === 'function' ? statusOrFn(request) : [statusOrFn, body, headers];

/**
 * Stands in for the transport a `CardConfig` carries, with the surface
 * `axios-mock-adapter` offered: `onPost`/`onGet`/`onAny`, `reply`/`replyOnce`/`networkError`,
 * a `history` of what was sent, and `reset`.
 *
 * Pass {@link FetchMock.fetch} to `CardConfig` — tests substitute the transport the same way a host does.
 */
class FetchMock {
  private handlers: Array<Handler> = [];

  readonly history: { get: Array<MockRequest>; post: Array<MockRequest> } = {
    get: [],
    post: [],
  };

  /**
   * The transport to hand `CardConfig`.
   * Bound to the instance so it can be passed on its own.
   */
  readonly fetch: FetchLike = async (url, init) => {
    const method = (init?.method ?? 'GET').toUpperCase();
    const request: MockRequest = {
      url,
      method,
      data: typeof init?.body === 'string' ? init.body : undefined,
    };

    if (method === 'GET') {
      this.history.get.push(request);
    } else if (method === 'POST') {
      this.history.post.push(request);
    }

    const index = this.handlers.findIndex((h) => matches(h, request));
    const handler = this.handlers[index];
    if (!handler) {
      throw new TypeError(`No mock handler for ${method} ${url}`);
    }
    if (handler.once) {
      this.handlers.splice(index, 1);
    }

    const [status, body, headers] = await handler.reply(request);
    return new Response(body === undefined ? '' : JSON.stringify(body), {
      status,
      ...(headers && { headers }),
    });
  };

  /** @returns The registrar for this matcher. */
  private on(method: string | undefined, matcher: Matcher): Registrar {
    const add = (reply: ReplyFn, once: boolean): FetchMock => {
      const handler: Handler = { method, matcher, reply, once };
      // a persistent handler replaces the one it repeats, the way axios-mock-adapter did,
      // so a test can re-answer a matcher its `beforeEach` already registered.
      const existing = once
        ? -1
        : this.handlers.findIndex((h) => !h.once && h.method === method && h.matcher === matcher);
      if (existing > -1) {
        this.handlers.splice(existing, 1, handler);
      } else {
        this.handlers.push(handler);
      }
      return this;
    };

    return {
      reply: (statusOrFn: number | ReplyFn, body?: unknown, headers?: Record<string, string>) =>
        add(asReplyFn(statusOrFn, body, headers), false),
      replyOnce: (statusOrFn: number | ReplyFn, body?: unknown, headers?: Record<string, string>) =>
        add(asReplyFn(statusOrFn, body, headers), true),
      networkError: () =>
        add(() => {
          throw new TypeError('Network Error');
        }, false),
    };
  }

  onGet(matcher?: Matcher): Registrar {
    return this.on('GET', matcher);
  }

  onPost(matcher?: Matcher): Registrar {
    return this.on('POST', matcher);
  }

  onAny(matcher?: Matcher): Registrar {
    return this.on(undefined, matcher);
  }

  /** Drops every handler and everything recorded. */
  reset(): void {
    this.handlers = [];
    this.history.get.length = 0;
    this.history.post.length = 0;
  }
}

/** A GraphQL answer as GitHub sends it, for a query whose result is `TResult`. */
type GraphQLBody<TResult> = GraphQLResponse<TResult>['data'];

/** A GraphQL answer that carries only errors, as a query GitHub refused outright gets. */
type GraphQLErrorBody = Omit<GraphQLBody<unknown>, 'data'> & { data?: null };

/** A REST search answer: the count the fetchers read, or what GitHub said instead of one. */
interface SearchBody {
  total_count?: number;
  incomplete_results?: boolean;
  items?: Array<unknown>;
  message?: string;
  error?: string;
  errors?: Array<{ message: string; resource?: string; field?: string; code?: string }>;
}

/** GitHub's GraphQL endpoint, which every fetcher but the commit search and WakaTime posts to. */
const GRAPHQL = 'https://api.github.com/graphql';

/**
 * Reads a GraphQL request back, as the mock recorded or is answering it.
 *
 * @returns The query text and its variables, `{}` for a request that sent none.
 */
const graphqlBody = (
  request: MockRequest | undefined,
): { query: string; variables: Record<string, unknown> } => {
  const { query = '', variables = {} } = JSON.parse(request?.data ?? '{}') as {
    query?: string;
    variables?: Record<string, unknown>;
  };
  return { query, variables };
};

export { FetchMock, GRAPHQL, graphqlBody };
export type { GraphQLBody, GraphQLErrorBody, SearchBody };
