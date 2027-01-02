/** @file The option tables of a card's page and of the common options', from the catalog. */

import { execFileSync } from 'node:child_process';

import type { CardKind } from '@stats-forge/github-stats-forge-catalog';

import { markdownTable } from './markdown-table.ts';
import { cachedBySources } from './sources.ts';

/** What the tables say of a card. */
type DocumentedCard = Pick<CardKind, 'id' | 'label' | 'options' | 'required'>;

const PRINT_CARDS = `
import { cards } from '@stats-forge/github-stats-forge-catalog';
process.stdout.write(JSON.stringify(cards));
`;

/**
 * Read in a process of its own: a second core beside the one the anvil loads registers its
 * failures twice, which throws. The condition picks the source, CI syncing before it builds.
 *
 * @returns Every card, less what JSON cannot carry.
 */
const readCards = (): ReadonlyArray<DocumentedCard> =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ['--conditions=@github-stats-forge/source', '--input-type=module', '--eval', PRINT_CARDS],
      { cwd: import.meta.dirname, encoding: 'utf8' },
    ),
  ) as ReadonlyArray<DocumentedCard>;

const cards = cachedBySources(readCards);

const findCard = (id: string): DocumentedCard => {
  const card = cards().find((candidate) => candidate.id === id);
  if (!card) {
    throw new Error(`The catalog has no "${id}" card`);
  }
  return card;
};

/** @returns The card's required params, as a markdown table. */
export const requiredParams = (id: string): string =>
  markdownTable(
    ['Option', 'What it is'],
    findCard(id).required.map(({ name, description }) => [`\`${name}\``, description]),
  );

/** @returns The card's own options, as a markdown table; the common options page has the rest. */
export const cardOptions = (id: string): string =>
  markdownTable(
    ['Option', 'Values', 'What it does'],
    findCard(id)
      .options.filter((option) => !option.common)
      .map(({ name, accepts, description }) => [`\`${name}\``, accepts, description]),
  );

/** @returns Which cards take the option, by the part of a label before its dash. */
const takenBy = (name: string): string => {
  const without = cards()
    .filter((card) => !card.options.some((option) => option.name === name))
    .map((card) => card.label.replace(/ — .*/, ''));
  return without.length === 0 ? 'all' : `all but ${without.join(', ')}`;
};

/** @returns Every option the cards share, as one markdown table. */
export const commonOptions = (): string => {
  const shared = cards().flatMap((card) => card.options.filter((option) => option.common));
  return markdownTable(
    ['Option', 'Values', 'What it does', 'Cards'],
    [...new Map(shared.map((option) => [option.name, option])).values()].map(
      ({ name, accepts, description }) => [`\`${name}\``, accepts, description, takenBy(name)],
    ),
  );
};
