/**
 * @file What each fetcher's page says about it, read from the fetcher's own doc comment: its
 * signature, every option and what comes back, so a page cannot describe one core no longer has.
 *
 * Nothing is written to disk, so it cannot be stale. Opening core's project costs ~110ms and each
 * fetcher then reads in single-digit ms, so it is cached until a source changes.
 */

import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { API, SignatureKind, SymbolFlags } from 'typescript/sync';
import type { Checker, Symbol as TsSymbol } from 'typescript/sync';

import { markdownTable } from './markdown-table.ts';
import { cachedBySources } from './sources.ts';

const REPO_ROOT = fileURLToPath(new URL('../../../../', import.meta.url));
const CORE_CONFIG = path.resolve(REPO_ROOT, 'packages/core/tsconfig.json');
const ENTRY = path.resolve(REPO_ROOT, 'packages/core/src/fetchers/index.ts');
const PAGES_DIR = fileURLToPath(new URL('../content/docs/docs/fetchers/', import.meta.url));

/** One option a fetcher takes. */
interface Option {
  name: string;
  type: string;
  optional: boolean;
  doc: string;
}

/** A fetcher, as its page describes it. */
interface Fetcher {
  name: string;
  summary: string;
  options: Array<Option>;
  returnType: string;
  returns: string;
}

/** @returns Whether the flag is set — `SymbolFlags` is a bit set. */
// oxlint-disable-next-line no-bitwise -- reading a bit set is the point of this function
const hasFlag = (flags: number, flag: number): boolean => (flags & flag) !== 0;

/** The page a fetcher is documented on, by the file name it takes. */
const pageFor = (name: string): string =>
  `${name.replaceAll(/(?<!^)(?<upper>[A-Z])/g, '-$<upper>').toLowerCase()}.md`;

/** @returns One fetcher read off the checker, as its page needs it. */
const read = (checker: Checker, exported: TsSymbol): Fetcher => {
  // The entry point re-exports, so the doc comment hangs off the aliased symbol.
  const symbol = checker.getAliasedSymbol(exported);
  const [signature] = checker.getSignaturesOfType(
    checker.getTypeOfSymbol(symbol),
    SignatureKind.Call,
  );
  if (!signature) {
    throw new Error(`${exported.name} is exported but is not callable`);
  }

  // A destructured parameter carries no names, so the options are its type's properties —
  // which is also where the `/** */` on each declaration ends up.
  const options = checker
    .getPropertiesOfType(checker.getParameterType(signature, 0))
    .map((property): Option => ({
      name: property.name,
      type: checker.typeToString(checker.getTypeOfSymbol(property)),
      optional: hasFlag(property.flags, SymbolFlags.Optional),
      doc: property.getDocumentationComment(checker),
    }));

  return {
    name: exported.name,
    summary: symbol.getDocumentationComment(checker),
    options,
    returnType: checker.typeToString(checker.getReturnTypeOfSignature(signature)),
    returns:
      symbol
        .getJsDocTags(checker)
        .find((tag) => tag.name === 'returns')
        ?.text?.trim() ?? '',
  };
};

/** @returns Every fetcher core exports, read in one pass and keyed by name. */
const readAll = (): Map<string, Fetcher> => {
  const api = new API({ cwd: REPO_ROOT });
  try {
    const snapshot = api.createSnapshot({ openProjects: [CORE_CONFIG] });
    const [project] = snapshot.getProjects();
    if (!project) {
      throw new Error(`No project opened for ${CORE_CONFIG}`);
    }

    const { program, checker } = project;
    const entry = program.getSourceFile(ENTRY);
    if (!entry) {
      throw new Error(`${ENTRY} is not part of the project`);
    }
    const moduleSymbol = checker.getSymbolAtLocation(entry);
    if (!moduleSymbol) {
      throw new Error(`${ENTRY} has no module symbol`);
    }

    const fetchers = checker
      .getExportsOfModule(moduleSymbol)
      .filter((exported) => exported.name.startsWith('fetch'))
      .map((exported) => read(checker, exported));

    return new Map(fetchers.map((fetcher) => [fetcher.name, fetcher]));
  } finally {
    api.close();
  }
};

const fetchers = cachedBySources(readAll);

/**
 * Not cached with the fetchers, since writing the page is what settles it.
 *
 * @throws {Error} When a fetcher has no page, so a new one is documented rather than dropped.
 */
const requirePages = (names: ReadonlyArray<string>): void => {
  const pages = new Set(readdirSync(PAGES_DIR));
  const undocumented = names.filter((name) => !pages.has(pageFor(name)));
  if (undocumented.length > 0) {
    throw new Error(
      `Exported from core with no page: ${undocumented.join(', ')}. ` +
        `Write ${undocumented.map((name) => `src/content/docs/docs/fetchers/${pageFor(name)}`).join(', ')}, ` +
        'with `<!-- generated api: <fetcher> -->` where the reference goes.',
    );
  }
};

const render = ({ name, summary, options, returnType, returns }: Fetcher): string =>
  [
    summary,
    '',
    '```ts',
    `${name}(options, config: CardConfig): ${returnType}`,
    '```',
    '',
    ...(options.length === 0
      ? []
      : [
          markdownTable(
            ['Option', 'Type', 'Required', 'What it is'],
            options.map(({ name: option, type, optional, doc }) => [
              `\`${option}\``,
              `\`${type}\``,
              optional ? 'no' : 'yes',
              doc || '—',
            ]),
          ),
          '',
        ]),
    `**Returns** \`${returnType}\`${returns ? ` — ${returns}` : ''}`,
  ].join('\n');

/**
 * @throws {Error} When core exports no such fetcher.
 *
 * @returns The fetcher's reference, as markdown.
 */
export const fetcherReference = (name: string): string => {
  const all = fetchers();
  requirePages([...all.keys()]);
  const fetcher = all.get(name);
  if (!fetcher) {
    throw new Error(`Core exports no fetcher called "${name}"`);
  }
  return render(fetcher);
};
