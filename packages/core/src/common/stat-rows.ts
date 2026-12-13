/**
 * @file The geometry and styles of a column of `createTextNode` stat rows, which the stats,
 * organization and organization activity cards share; WakaTime's rows measure their labels by it.
 */

import { CARD_STYLE, font, rule } from '@stats-forge/card-kit';
import type { CssChild } from '@stats-forge/card-kit';

/** How far a stat row is translated into the card; see `createTextNode`. */
const STAT_ROW_X = CARD_STYLE.padding.x;
/** `createTextNode`'s own label offset, which it applies only when icons are shown. */
const LABEL_X_OFFSET = 25;
/** Smallest gap kept between the longest label and its value. */
const LABEL_VALUE_GAP = 16;

/** @returns The room the widest label takes, icon and gap to its value included. */
const labelRoom = (widestLabel: number, showIcons: boolean): number =>
  (showIcons ? LABEL_X_OFFSET : 0) + widestLabel + LABEL_VALUE_GAP;

/**
 * A value ends at the card's inner edge, or right after the widest label on a card too narrow for that.
 *
 * @returns Where the values are anchored, from the row's start.
 */
const valueAnchor = (width: number, widestLabel: number, showIcons: boolean): number =>
  Math.round(
    Math.max(width - CARD_STYLE.padding.x - STAT_ROW_X, labelRoom(widestLabel, showIcons)),
  );

/** @returns The rows' text rule. */
const statTextRule = (textColor: string): CssChild =>
  rule('.stat', {
    font: font('regular', 'body'),
    fill: textColor,
    'font-variant-numeric': 'tabular-nums',
  });

const STAGGER_RULE = rule('.stagger', { animation: 'fadeInAnimation 0.3s ease-in-out backwards' });

/** Labels recede so that the values read first. */
const WEIGHT_RULES: ReadonlyArray<CssChild> = [
  rule('.not_bold', { 'font-weight': CARD_STYLE.fontWeight.regular, opacity: 0.75 }),
  rule('.bold', { 'font-weight': CARD_STYLE.fontWeight.semibold }),
];

/** @returns The rows' icon rule, hiding them unless shown. */
const statIconRule = (iconColor: string, showIcons: boolean): CssChild =>
  rule('.icon', { fill: iconColor, opacity: 0.75, display: showIcons ? 'block' : 'none' });

export {
  LABEL_VALUE_GAP,
  labelRoom,
  STAGGER_RULE,
  STAT_ROW_X,
  statIconRule,
  statTextRule,
  valueAnchor,
  WEIGHT_RULES,
};
