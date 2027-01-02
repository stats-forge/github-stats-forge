import { writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { CARD_FILE_VERSION } from '@stats-forge/github-stats-forge-catalog';
import { afterEach, describe, expect, it } from 'vitest';

import { readSavedCard, savedCardExists, toAnswers, writeSavedCard } from '../src/saved-card.ts';

import { card, removeTempDirs, tempDir } from './_fixtures.ts';

afterEach(removeTempDirs);

describe(writeSavedCard, () => {
  it('writes the card and its options on the root, as a query string would carry them', async () => {
    const file = path.join(tempDir(), 'card.json');

    await writeSavedCard(file, card('stats'), {
      username: 'anuraghazra',
      show_icons: 'true',
    });

    expect(JSON.parse(await readFile(file, 'utf8'))).toStrictEqual({
      version: CARD_FILE_VERSION,
      card: 'stats',
      username: 'anuraghazra',
      show_icons: 'true',
    });
  });

  it('creates the folders the path names', async () => {
    const file = path.join(tempDir(), 'cards', 'card.json');

    await writeSavedCard(file, card('stats'), { username: 'anuraghazra' });

    await expect(readFile(file, 'utf8')).resolves.toContain('"username": "anuraghazra"');
  });
});

describe(readSavedCard, () => {
  it('reads back what was written', async () => {
    const file = path.join(tempDir(), 'card.json');
    await writeSavedCard(file, card('top-langs'), {
      username: 'anuraghazra',
      layout: 'donut',
    });

    const loaded = await readSavedCard(file);

    expect(loaded.card.id).toBe('top-langs');
    expect(loaded.options).toStrictEqual({
      username: 'anuraghazra',
      layout: 'donut',
    });
  });

  it('says so when the file is not JSON', async () => {
    const file = path.join(tempDir(), 'broken.json');
    writeFileSync(file, '{ not json');

    await expect(readSavedCard(file)).rejects.toThrow(/not readable as JSON/);
  });

  it('says so when the card is not one this version renders', async () => {
    const file = path.join(tempDir(), 'unknown.json');
    writeFileSync(file, '{ "version": 1, "card": "sparklines" }');

    await expect(readSavedCard(file)).rejects.toThrow(/names no card/);
  });

  it('reads a file written by hand, without reading its envelope back as options', async () => {
    const file = path.join(tempDir(), 'envelope.json');
    writeFileSync(file, '{ "version": 1, "card": "gist", "id": "abc123" }');

    const loaded = await readSavedCard(file);

    expect(loaded.options).toStrictEqual({ id: 'abc123' });
  });

  it('reads a file that names no version, there having been no format before it', async () => {
    const file = path.join(tempDir(), 'unversioned.json');
    writeFileSync(file, '{ "card": "gist", "id": "abc123" }');

    await expect(readSavedCard(file)).resolves.toMatchObject({
      options: { id: 'abc123' },
    });
  });

  it.each([
    ['text', '"1"'],
    ['null, which is not the same as absent', 'null'],
    ['zero', '0'],
    ['negative', '-3'],
    ['fractional', '0.5'],
  ])('refuses a version that is %s, rather than reading it as the first', async (_what, value) => {
    const file = path.join(tempDir(), 'malformed.json');
    writeFileSync(file, `{ "version": ${value}, "card": "gist", "id": "abc123" }`);

    await expect(readSavedCard(file)).rejects.toThrow(/not a whole number from 1/);
  });

  it('refuses a file written by a newer build rather than guessing at it', async () => {
    const file = path.join(tempDir(), 'newer.json');
    writeFileSync(
      file,
      `{ "version": ${String(CARD_FILE_VERSION + 1)}, "card": "gist", "id": "x" }`,
    );

    await expect(readSavedCard(file)).rejects.toThrow(/Update the CLI/);
  });

  it('drops an option that could not have come off a query string', async () => {
    const file = path.join(tempDir(), 'odd.json');
    writeFileSync(file, '{ "card": "stats", "username": "x", "hide": ["a"], "card_width": 400 }');

    await expect(readSavedCard(file)).resolves.toMatchObject({
      options: { username: 'x' },
    });
  });
});

describe(savedCardExists, () => {
  it('knows whether there is anything to load', () => {
    const file = path.join(tempDir(), 'card.json');
    expect(savedCardExists(file)).toBe(false);
    writeFileSync(file, '{}');
    expect(savedCardExists(file)).toBe(true);
  });
});

describe(toAnswers, () => {
  it('gives a boolean option its boolean back', () => {
    const answers = toAnswers(card('stats'), {
      username: 'anuraghazra',
      show_icons: 'true',
      hide_rank: 'false',
    });

    expect(answers.get('username')).toBe('anuraghazra');
    expect(answers.get('show_icons')).toBe(true);
    expect(answers.get('hide_rank')).toBe(false);
  });

  it.each([
    ['on', true],
    ['1', true],
    ['TRUE', true],
    ['', true],
    ['off', false],
    ['0', false],
  ])('reads the boolean %j as a card does', (value, read) => {
    expect(toAnswers(card('stats'), { show_icons: value }).get('show_icons')).toBe(read);
  });

  it('keeps a word no boolean takes, for the render to reject', () => {
    expect(toAnswers(card('stats'), { show_icons: 'yes' }).get('show_icons')).toBe('yes');
  });

  it('splits a list back into its values', () => {
    const answers = toAnswers(card('stats'), { show: 'reviews, prs_merged', hide: '' });

    expect(answers.get('show')).toStrictEqual(['reviews', 'prs_merged']);
    expect(answers.get('hide')).toStrictEqual([]);
  });

  it('leaves everything else as the string it was', () => {
    const answers = toAnswers(card('top-langs'), { layout: 'donut', langs_count: '4' });

    expect(answers.get('layout')).toBe('donut');
    expect(answers.get('langs_count')).toBe('4');
  });
});
