import type { ApiResult } from '@stats-forge/github-stats-forge-core/api';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CardCache, STALE_WHILE_REVALIDATE, cacheKey, ttlFor } from '../src/cache.ts';

const success: ApiResult = { status: 'success', content: '<svg />' };

const failure = (retryable: boolean): ApiResult => ({
  status: 'error',
  retryable,
  content: '<svg />',
  error: {
    code: retryable ? 'upstream' : 'not_found',
    reason: undefined,
    message: '',
    secondaryMessage: undefined,
    text: '',
    param: undefined,
  },
});

afterEach(() => {
  vi.useRealTimers();
});

describe(ttlFor, () => {
  it('does not let a caller shorten how long a failure keeps', () => {
    expect(ttlFor(failure(false), 60)).toBe(3600);
    expect(ttlFor(failure(true), 60)).toBe(600);
  });

  it('turns everything off when the deployment asked for none', () => {
    expect(ttlFor(success, 0)).toBe(0);
    expect(ttlFor(failure(true), 0)).toBe(0);
  });
});

describe(cacheKey, () => {
  it('is the same for two orderings of one query', () => {
    const first = cacheKey('/api/stats', new URLSearchParams('username=a&theme=ember_dark'));
    const second = cacheKey('/api/stats', new URLSearchParams('theme=ember_dark&username=a'));

    expect(first).toBe(second);
  });

  it('separates two paths asking the same thing', () => {
    const params = new URLSearchParams('username=a');

    expect(cacheKey('/api/stats', params)).not.toBe(cacheKey('/api/top-langs', params));
  });
});

describe(CardCache, () => {
  it('forgets an entry once its TTL has run out', () => {
    vi.useFakeTimers();
    const cache = new CardCache(10, STALE_WHILE_REVALIDATE);
    cache.set('k', success, 60);

    vi.advanceTimersByTime(59_000);
    expect(cache.get('k')?.age).toBe(59);

    vi.advanceTimersByTime(2000);
    expect(cache.get('k')).toBeUndefined();
  });

  it('stores nothing when caching is off', () => {
    const cache = new CardCache(10, STALE_WHILE_REVALIDATE);
    cache.set('k', success, 0);

    expect(cache.size).toBe(0);
  });

  it('drops the oldest entry rather than growing past its cap', () => {
    const cache = new CardCache(3, STALE_WHILE_REVALIDATE);
    for (const key of ['a', 'b', 'c', 'd']) {
      cache.set(key, success, 60);
    }

    expect(cache.size).toBe(3);
    expect(cache.get('a')).toBeUndefined();
    expect(cache.get('d')).toBeDefined();
  });

  it('sweeps what has expired before evicting anything still fresh', () => {
    vi.useFakeTimers();
    const cache = new CardCache(3, STALE_WHILE_REVALIDATE);
    // not the oldest, so evicting the oldest instead of sweeping would drop `b` and fail here
    cache.set('b', success, 3600);
    cache.set('expired', success, 60);
    cache.set('c', success, 3600);

    vi.advanceTimersByTime(61_000);
    cache.set('d', success, 3600);

    expect(cache.get('b')).toBeDefined();
    expect(cache.get('c')).toBeDefined();
    expect(cache.get('d')).toBeDefined();
  });

  it('holds an error beside a full cache of cards, and drops none of them, fresh or stale', () => {
    vi.useFakeTimers();
    const cache = new CardCache(2, STALE_WHILE_REVALIDATE);
    cache.set('stale', success, 60);
    cache.set('fresh', success, 3600);
    vi.advanceTimersByTime(61_000);

    for (const key of ['a', 'b', 'c']) {
      cache.set(key, failure(true), 600);
    }

    expect(cache.getStale('stale')).toBeDefined();
    expect(cache.get('fresh')).toBeDefined();
    expect(cache.get('a')).toBeUndefined();
    expect(cache.get('c')?.result.status).toBe('error');
    expect(cache.size).toBe(4);
  });

  it('answers a key with the last thing stored under it, card or error', () => {
    const cache = new CardCache(1, STALE_WHILE_REVALIDATE);
    cache.set('k', success, 60);
    cache.set('k', failure(false), 60);
    expect(cache.get('k')?.result.status).toBe('error');
    expect(cache.getStale('k')).toBeUndefined();

    cache.set('k', success, 60);
    expect(cache.get('k')?.result.status).toBe('success');
    expect(cache.size).toBe(1);
  });

  it('keeps an expired success through the stale window, for getStale alone', () => {
    vi.useFakeTimers();
    const cache = new CardCache(10, STALE_WHILE_REVALIDATE);
    cache.set('k', success, 60);

    vi.advanceTimersByTime(61_000);
    expect(cache.get('k')).toBeUndefined();
    expect(cache.getStale('k')).toMatchObject({ result: success, age: 61 });

    vi.advanceTimersByTime(STALE_WHILE_REVALIDATE * 1000);
    expect(cache.getStale('k')).toBeUndefined();
  });

  it('never keeps an error stale', () => {
    vi.useFakeTimers();
    const cache = new CardCache(10, STALE_WHILE_REVALIDATE);
    cache.set('k', failure(true), 60);

    vi.advanceTimersByTime(61_000);
    expect(cache.getStale('k')).toBeUndefined();
  });

  it('keeps no stale card when its window is 0, and reads a negative one as 0', () => {
    vi.useFakeTimers();
    const none = new CardCache(10, 0);
    const negative = new CardCache(10, -60);
    none.set('k', success, 60);
    negative.set('k', success, 60);

    vi.advanceTimersByTime(30_000);
    expect(negative.get('k')).toBeDefined();

    vi.advanceTimersByTime(31_000);
    expect(none.getStale('k')).toBeUndefined();
    expect(negative.getStale('k')).toBeUndefined();
  });
});

describe('a cache outliving its process', () => {
  it('hands over its successes, not its errors', () => {
    const cache = new CardCache(10, 60);
    cache.set('ok', success, 60);
    cache.set('broken', failure(false), 60);

    expect(cache.heldCards().map((card) => card.key)).toStrictEqual(['ok']);
  });

  it('takes a card back with the age it had, so a hit does not claim a full life', () => {
    vi.useFakeTimers();
    const before = new CardCache(10, 60);
    before.set('k', success, 600);
    vi.advanceTimersByTime(100_000);

    const after = new CardCache(10, 60);
    const restored = after.restore(before.heldCards());

    expect(restored).toBe(1);
    expect(after.get('k')).toStrictEqual({ result: success, age: 100 });
  });

  it('takes back an expired card as stale under its own window, and drops one past it', () => {
    vi.useFakeTimers();
    const before = new CardCache(10, STALE_WHILE_REVALIDATE);
    before.set('k', success, 60);
    vi.advanceTimersByTime(120_000);
    const held = before.heldCards();

    const keeping = new CardCache(10, STALE_WHILE_REVALIDATE);
    const none = new CardCache(10, 0);

    expect(keeping.restore(held)).toBe(1);
    expect(keeping.get('k')).toBeUndefined();
    expect(keeping.getStale('k')).toBeDefined();
    expect(none.restore(held)).toBe(0);
  });

  it('keeps the newest when it holds fewer than it is handed', () => {
    vi.useFakeTimers();
    const before = new CardCache(10, 60);
    before.set('old', success, 600);
    vi.advanceTimersByTime(1000);
    before.set('new', success, 600);

    const small = new CardCache(1, 60);

    expect(small.restore(before.heldCards().toReversed())).toBe(1);
    expect(small.get('new')).toBeDefined();
    expect(small.get('old')).toBeUndefined();
  });
});
