/**
 * @file Puts what each `<!-- generated … -->` marker stands for in the page, at build time, so
 * nothing generated is committed. The prose around a marker is hand-written and untouched.
 */

import type { RemarkPlugin } from '@astrojs/markdown-remark';

import { cliDemo } from './cli-demo.ts';
import { fetcherReference } from './fetcher-reference.ts';
import { cardOptions, commonOptions, requiredParams } from './option-tables.ts';

/** What each marker becomes, given what follows its colon. */
const GENERATORS: Readonly<Record<string, (subject: string) => string>> = {
  api: fetcherReference,
  common: commonOptions,
  demo: cliDemo,
  options: cardOptions,
  required: requiredParams,
};

const PREFIX = /^<!--\s*generated\b/;
const MARKER = /^<!--\s*generated\s+(?<name>\w+):\s*(?<subject>\S+)\s*-->$/;

/**
 * @throws {Error} When the prefix is there and no generator answers, as on a misspelled marker.
 *
 * @returns What the marker stands for, or `undefined` for any other HTML.
 */
const generated = (html: string): string | undefined => {
  if (!PREFIX.test(html)) {
    return undefined;
  }
  const { name = '', subject = '' } = MARKER.exec(html)?.groups ?? {};
  const generate = GENERATORS[name];
  if (!generate) {
    const known = Object.keys(GENERATORS).join(', ');
    throw new Error(`"${html}" is not \`<!-- generated <${known}>: <subject> -->\``);
  }
  return generate(subject);
};

export const remarkGenerated: RemarkPlugin = function remarkGenerated() {
  // The processor parses with the same configuration as the page, so a table here is a table there.
  const parse = this.parse.bind(this);

  return (tree) => {
    tree.children = tree.children.flatMap((child) => {
      const markdown = child.type === 'html' ? generated(child.value.trim()) : undefined;
      // `parse` is typed as returning unified's generic node; the processor is mdast's.
      return markdown === undefined ? [child] : (parse(markdown) as typeof tree).children;
    });
  };
};
