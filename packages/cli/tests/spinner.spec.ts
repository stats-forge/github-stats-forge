import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Mock } from 'vitest';

import type { SpinnerStream } from '../src/spinner.ts';
import { withSpinner } from '../src/spinner.ts';

/** @returns A stream recording what is written to it. */
const fakeStream = (isTTY: boolean): { isTTY: boolean; write: Mock<SpinnerStream['write']> } => ({
  isTTY,
  write: vi.fn<SpinnerStream['write']>(),
});

afterEach(() => {
  vi.useRealTimers();
});

describe(withSpinner, () => {
  it('answers with what the work answered', async () => {
    const stream = fakeStream(false);

    await expect(
      withSpinner('Rendering', async () => Promise.resolve('the card'), stream),
    ).resolves.toBe('the card');
  });

  it('prints the label once when nothing can animate', async () => {
    const stream = fakeStream(false);

    await withSpinner('Rendering', async () => Promise.resolve(1), stream);

    expect(stream.write).toHaveBeenCalledExactlyOnceWith('Rendering…\n');
  });

  it('hides the cursor and gives it back', async () => {
    const stream = fakeStream(true);

    await withSpinner('Rendering', async () => Promise.resolve(1), stream);

    expect(stream.write).toHaveBeenNthCalledWith(1, expect.stringContaining('[?25l'));
    expect(stream.write).toHaveBeenLastCalledWith(expect.stringContaining('[?25h'));
  });

  it('gives the cursor back when the work throws', async () => {
    const stream = fakeStream(true);

    await expect(
      withSpinner('Rendering', async () => Promise.reject(new Error('nope')), stream),
    ).rejects.toThrow('nope');

    expect(stream.write).toHaveBeenLastCalledWith(expect.stringContaining('[?25h'));
  });

  it('draws a frame beside the label while it waits', async () => {
    vi.useFakeTimers();
    const stream = fakeStream(true);

    const done = withSpinner('Rendering', async () => vi.advanceTimersByTimeAsync(200), stream);
    await done;

    const frames = stream.write.mock.calls
      .map(([chunk]) => chunk)
      .filter((chunk) => chunk.includes('Rendering'));
    expect(frames.length).toBeGreaterThan(0);
    expect(frames[0]).toMatch(/[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏] Rendering$/);
  });

  it('stops the timer, so the process can exit', async () => {
    vi.useFakeTimers();
    const stream = fakeStream(true);

    await withSpinner('Rendering', async () => Promise.resolve(1), stream);
    expect(vi.getTimerCount()).toBe(0);
  });
});
