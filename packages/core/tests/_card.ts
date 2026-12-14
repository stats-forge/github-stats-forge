/**
 * @file What the card specs read off a drawn card, so a test says what it checks rather than how
 * to dig it out of the SVG.
 */

import { screen } from '@testing-library/dom';
import { cssToObject } from '@uppercod/css-to-object';
import type { CssBlock } from '@uppercod/css-to-object';

/**
 * Puts a card into the document.
 *
 * @returns The card's root `<svg>`.
 */
const draw = (svg: string): SVGSVGElement => {
  document.body.innerHTML = svg;
  const root = document.querySelector('svg');
  if (!root) {
    throw new Error('no <svg> was drawn');
  }
  return root;
};

/** @returns The block under `key`: a rule, or an at-rule's rules; `undefined` for a declaration. */
const blockAt = (block: CssBlock | undefined, key: string): CssBlock | undefined => {
  const value = block?.[key];
  if (typeof value === 'string') {
    return undefined;
  }
  return value;
};

/**
 * A declaration of the drawn card's rule for `selector`, in light mode or in the dark block.
 *
 * @returns The value as written, or `undefined` when the rule does not declare it.
 */
const cssValue = (
  selector: string,
  property: string,
  scheme: 'light' | 'dark' = 'light',
): string | undefined => {
  const host = cssToObject(document.querySelector('style')?.textContent ?? '')[':host'];
  const rules = scheme === 'dark' ? blockAt(host, '@media (prefers-color-scheme: dark) ') : host;
  const value = blockAt(rules, `${selector} `)?.[property];
  if (typeof value !== 'string') {
    return undefined;
  }
  return value.trim();
};

/**
 * Where an element's own `translate(x, y)` puts it, which is how a card places a group.
 *
 * @returns The offset, `0` on an axis the element does not move along.
 */
const translateOf = (element: Element | null | undefined): { x: number; y: number } => {
  const { x = '0', y = '0' } =
    /translate\((?<x>-?[\d.]+),\s*(?<y>-?[\d.]+)\)/u.exec(element?.getAttribute('transform') ?? '')
      ?.groups ?? {};
  return { x: Number(x), y: Number(y) };
};

/**
 * Where an element starts across the card: its own `x`, plus the offset of every group and nested
 * `<svg>` around it.
 *
 * @returns The x, in the root `<svg>`'s units.
 */
const xOf = (element: Element): number => {
  let x = Number(element.getAttribute('x') ?? 0);
  for (let parent = element.parentElement; parent?.parentElement; parent = parent.parentElement) {
    x += parent.tagName === 'svg' ? Number(parent.getAttribute('x') ?? 0) : translateOf(parent).x;
  }
  return x;
};

/** @returns A `toHaveTextContent` matcher for `text` alone, which a plain string matches inside. */
const exactly = (text: string): RegExp => new RegExp(`^${RegExp.escape(text)}$`, 'u');

/** @returns Those of `ids` the drawn card carries a test id for, in the order given. */
const drawnIds = (ids: ReadonlyArray<string>): Array<string> =>
  ids.filter((id) => screen.queryByTestId(id) !== null);

/**
 * The reduced-motion media block carries the same declaration as the unconditional rule, so
 * finding it at all proves nothing about the option.
 *
 * @returns 1 when only reduced-motion stops the animation, 2 when the card stops it outright.
 */
const noMotionRules = (): number =>
  (document.querySelector('style')?.textContent ?? '').split('animation-duration: 0s !important')
    .length - 1;

/** @returns The light scheme's color for one heat stop: 0 the brightest, 2 the deepest. */
const heatStop = (index: 0 | 1 | 2): string | null | undefined =>
  document.querySelector(`#heat .heat-${String(index)}`)?.getAttribute('stop-color');

export { cssValue, draw, drawnIds, exactly, heatStop, noMotionRules, translateOf, xOf };
