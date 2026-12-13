/**
 * `@uppercod/css-to-object` ships type definitions but does not expose them
 * through its package.json `exports` map, so they cannot be resolved under
 * `nodenext`. Declare the minimal surface used in tests here.
 */
declare module '@uppercod/css-to-object' {
  /** A rule's declarations, or, under an at-rule's key, the rules it nests. */
  export interface CssBlock {
    [key: string]: string | CssBlock;
  }
  export function cssToObject(css: string): Record<string, CssBlock>;
}
