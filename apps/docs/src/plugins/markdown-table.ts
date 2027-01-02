/** @file The one way a generator here writes a markdown table. */

/** @returns The table, with the pipes that would end a cell early escaped. */
export const markdownTable = (
  headers: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<string>>,
): string =>
  [headers, headers.map(() => '---'), ...rows]
    .map((cells) => `| ${cells.map((text) => text.replaceAll('|', String.raw`\|`)).join(' | ')} |`)
    .join('\n');
