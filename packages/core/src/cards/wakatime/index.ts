import {
  CARD_STYLE,
  Card,
  HEAT_PAINT,
  atRule,
  compactColumnWidth,
  createProgressNode,
  el,
  firefoxFontSize,
  flexLayout,
  font,
  formatDecimal,
  getLightDarkColors,
  isPrefixedHexColor,
  localize,
  measureText,
  rule,
} from '@stats-forge/card-kit';
import type { Child, CssChild, Locale, Localized, MarkupElement } from '@stats-forge/card-kit';

import { CARD_ICON, GROW_WIDTH_KEYFRAMES } from '../../common/brand.ts';
import { getLanguageColor } from '../../common/languageColors.ts';
import { commonLocales } from '../../common/locales.ts';
import { lowercaseTrim } from '../../common/ops.ts';
import { labelRoom } from '../../common/stat-rows.ts';
import type {
  WakaTimeData,
  WakaTimeDuration,
  WakaTimeLang,
} from '../../fetchers/wakatime/types.ts';
import type { CardOptions, CommonCardOptions } from '../options.ts';

import { wakatimeCardLocales } from './locales.ts';

const DEFAULT_CARD_WIDTH = CARD_STYLE.width.wide;
const MIN_CARD_WIDTH = 250;
const COMPACT_LAYOUT_MIN_WIDTH = 400;
const LINE_HEIGHT = 25;
/** How far the compact layout's bar and first legend row reach below the body's top. */
const COMPACT_LAYOUT_INK = 10;
/** Where a normal row's bar starts, unless a label is too wide for it. */
const LABEL_COLUMN = 110;
/** How far a section's label pushes its bar or rows down, on a card drawing several breakdowns. */
const SECTION_LABEL_HEIGHT = 20;
/** Air between one breakdown's section and the label of the next. */
const SECTION_GAP = 15;
/** Where the value starts past the bar's end, from the label column. */
const PROGRESSBAR_PADDING = LABEL_COLUMN + 20;
const HIDDEN_PROGRESSBAR_PADDING = 170;
const COMPACT_LAYOUT_PROGRESSBAR_PADDING = CARD_STYLE.padding.x;
/** Everything in a row but its bar: both paddings, the label column and the value. */
const TOTAL_TEXT_WIDTH = LABEL_COLUMN + 115 + 2 * CARD_STYLE.padding.x;
/** The narrowest bar a row keeps: a compact-step card's, so a narrower card widens to that step. */
const MIN_BAR_WIDTH = CARD_STYLE.width.compact - TOTAL_TEXT_WIDTH;
/** Where the right column sits on a default-width card, while the left column leaves it room. */
const COMPACT_RIGHT_X = 230;

/** Layouts the card can draw; the api validates `layout` against this. */
const WAKATIME_LAYOUTS = ['compact', 'normal'] as const;
type WakaTimeLayout = (typeof WAKATIME_LAYOUTS)[number];

/** The lists WakaTime splits the range's time into; the api validates `breakdown` against this. */
const BREAKDOWNS = ['languages', 'editors', 'operating_systems', 'categories'] as const;
type Breakdown = (typeof BREAKDOWNS)[number];

/** What the card knows of each breakdown. */
const BREAKDOWN: Record<
  Breakdown,
  {
    /** The card's own title when it draws this breakdown alone, before the range is added. */
    title: (t: Localized<typeof wakatimeCardLocales>) => string;
    /** What heads this breakdown's section on a card drawing several. */
    section: (t: Localized<typeof wakatimeCardLocales>) => string;
  }
> = {
  languages: { title: (t) => t.title(), section: (t) => t.languagesSection() },
  editors: { title: (t) => t.editorsTitle(), section: (t) => t.editorsSection() },
  operating_systems: {
    title: (t) => t.operatingSystemsTitle(),
    section: (t) => t.operatingSystemsSection(),
  },
  categories: { title: (t) => t.categoriesTitle(), section: (t) => t.categoriesSection() },
};

/** @returns Whether a breakdown's entries have colors of their own, GitHub's, as only languages do. */
const hasOwnColors = (breakdown: Breakdown): boolean => breakdown === 'languages';

/** How an entry's time is written; the api validates `value_format` against this. */
const VALUE_FORMATS = ['time', 'percent'] as const;
type ValueFormat = (typeof VALUE_FORMATS)[number];

interface WakaTimeOptions extends CommonCardOptions {
  locale: Locale;
  hide_title: boolean;
  hide_langs: Array<string>;
  card_width: number;
  hide_progress: boolean;
  title: string;
  layout: WakaTimeLayout;
  /**
   * Which of WakaTime's lists the card splits the time by, each its own section, in this order;
   * languages alone when empty. `hide_langs` acts on every section, `langs_count` on each.
   */
  breakdown: Array<Breakdown>;
  langs_count: number;
  value_format: ValueFormat;
  disable_animations: boolean;
}

/**
 * Creates the no coding activity SVG node.
 *
 * @returns No coding activity SVG node string.
 */
const noCodingActivityNode = ({ text }: { text: string }): MarkupElement =>
  el('text', { x: CARD_STYLE.padding.x, y: 11, class: 'stat bold' }, text);

/** Writes a language's value. */
type LangValueFormatter = (lang: WakaTimeLang) => string;

/**
 * Builds the card's value writer once, from its `value_format` and locale.
 *
 * @returns The writer every row draws its value through.
 */
const langValueFormatter = (
  value_format: ValueFormat,
  locale: Locale | undefined,
): LangValueFormatter => {
  if (value_format === 'percent') {
    return (lang) => `${formatDecimal(lang.percent, locale, 2)} %`;
  }

  return (lang) => lang.text;
};

/**
 * The text a compact row draws for a language.
 *
 * @returns The language's name and its value.
 */
const compactLabel = (lang: WakaTimeLang, formatValue: LangValueFormatter): string =>
  `${lang.name} - ${formatValue(lang)}`;

/**
 * Places the compact layout's right column clear of the left column's widest label.
 *
 * @returns The right column's x, and the card width both columns need.
 */
const measureCompactColumns = ({
  sections,
  formatValue,
  width,
}: {
  /** Every section's entries: the sections share their columns, so the legends line up. */
  sections: Array<Array<WakaTimeLang>>;
  formatValue: LangValueFormatter;
  width: number;
}): { rightX: number; width: number } => {
  const widest = (column: Array<WakaTimeLang>): number =>
    compactColumnWidth(column.map((lang) => compactLabel(lang, formatValue)));
  const left = sections.flatMap((langs) => langs.filter((_, index) => index % 2 === 0));
  const right = sections.flatMap((langs) => langs.filter((_, index) => index % 2 === 1));
  const rightX = Math.max(
    COMPACT_RIGHT_X + (width - DEFAULT_CARD_WIDTH) / 2,
    CARD_STYLE.padding.x + widest(left) + CARD_STYLE.compactList.columnAir,
  );
  return {
    rightX,
    width: Math.max(width, Math.ceil(rightX + widest(right) + CARD_STYLE.padding.x)),
  };
};

/** How a rank of an uncolored breakdown is painted. */
interface RankPaint {
  fill: string;
  'fill-opacity': number;
}

/** How a compact segment and its legend dot are painted. */
interface SegmentPaint extends Partial<RankPaint> {
  class?: string;
}

/** How faint the last rank grows, once the heat's stops have repeated. */
const FAINTEST_RANK = 0.35;

/**
 * The heat's distinct stops in rank order, fading each time they repeat: a theme whose stops are
 * one color still tells its ranks apart.
 *
 * @returns One paint per rank.
 */
const rankPaints = (heat: ReadonlyArray<string>, ranks: number): Array<RankPaint> => {
  const stops = [...new Set(heat.map((stop) => stop.toLowerCase()))];
  const rounds = Math.ceil(ranks / stops.length);
  return Array.from({ length: ranks }, (_, index) => {
    const round = Math.floor(index / stops.length);
    const fade = rounds > 1 ? 1 - (round * (1 - FAINTEST_RANK)) / (rounds - 1) : 1;
    return { fill: stops[index % stops.length] ?? '', 'fill-opacity': Number(fade.toFixed(2)) };
  });
};

/**
 * A language keeps GitHub's color; an editor, system or category has none, so it takes its rank's
 * class, which the CSS paints per scheme, over the light paint, kept for a renderer without CSS.
 *
 * @returns The attributes that paint the entry at `index`.
 */
const segmentPaint = (
  breakdown: Breakdown,
  name: string,
  index: number,
  lightRanks: Array<RankPaint>,
): SegmentPaint => {
  if (hasOwnColors(breakdown)) {
    return { fill: getLanguageColor(name) };
  }
  return { class: `heat-fill-${String(index)}`, ...lightRanks[index] };
};

/**
 * Create compact WakaTime layout.
 *
 * @returns The compact layout language SVG node.
 */
const createCompactLangNode = ({
  lang,
  x,
  y,
  formatValue,
  paint,
}: {
  lang: WakaTimeLang;
  x: number;
  y: number;
  formatValue: LangValueFormatter;
  paint: SegmentPaint;
}): MarkupElement =>
  el(
    'g',
    { transform: `translate(${x}, ${y})` },
    el('circle', { cx: 5, cy: 6, r: 5, ...paint }),
    el(
      'text',
      { 'data-testid': 'lang-name', x: CARD_STYLE.compactList.labelX, y: 10, class: 'lang-name' },
      compactLabel(lang, formatValue),
    ),
  );

/**
 * Create WakaTime language text node item.
 *
 * @returns The language text node items.
 */
const createLanguageTextNode = ({
  langs,
  y,
  formatValue,
  rightX,
  paint,
}: {
  langs: Array<WakaTimeLang>;
  y: number;
  formatValue: LangValueFormatter;
  rightX: number;
  /** Paints an entry's dot as its bar segment is painted. */
  paint: (lang: WakaTimeLang, index: number) => SegmentPaint;
}): Array<Child> =>
  langs.map((lang, index) => {
    const isLeft = index % 2 === 0;
    return createCompactLangNode({
      lang,
      x: isLeft ? CARD_STYLE.padding.x : rightX,
      y: y + LINE_HEIGHT * Math.floor(index / 2),
      formatValue,
      paint: paint(lang, index),
    });
  });

/**
 * Create WakaTime text item.
 *
 * @returns The text SVG node.
 */
const createTextNode = ({
  id,
  label,
  value,
  index,
  percent,
  valueX,
  bar,
}: {
  id: string;
  label: string;
  value: string;
  index: number;
  percent: number;
  /** Where the value starts, from the row's start. */
  valueX: number;
  /** Where the bar starts and how wide it is; none when the bars are hidden. */
  bar: { x: number; width: number } | undefined;
}): MarkupElement => {
  const staggerDelay = (index + 3) * 150;

  return el(
    'g',
    {
      class: 'stagger',
      style: `animation-delay: ${staggerDelay}ms`,
      transform: `translate(${CARD_STYLE.padding.x}, 0)`,
    },
    el('text', { class: 'stat bold', y: 12.5, 'data-testid': id }, `${label}:`),
    el('text', { class: 'stat', x: valueX, y: 12.5 }, value),
    bar &&
      createProgressNode({
        x: bar.x,
        y: 4,
        progress: percent,
        width: bar.width,
        delay: staggerDelay + 300,
      }),
  );
};

/**
 * Rescales the percentages to the languages kept, so the compact progress bar still fills.
 *
 * @returns Copies of the languages, leaving the caller's data as it was.
 */
const recalculatePercentages = <Lang extends WakaTimeLang>(languages: Array<Lang>): Array<Lang> => {
  const totalSum = languages.reduce((sum, language) => sum + language.percent, 0);
  // shares rounding to nothing have no total to rescale to, and would divide by zero
  if (totalSum <= 0) {
    return [...languages];
  }
  const weight = Number((100 / totalSum).toFixed(2));
  return languages.map((language) => ({
    ...language,
    percent: Number((language.percent * weight).toFixed(2)),
  }));
};

/**
 * Retrieves CSS styles for a card.
 *
 * @returns Card CSS styles.
 */
const getStyles = ({ textColor }: { textColor: string }): Array<CssChild> => {
  if (!isPrefixedHexColor(textColor)) {
    throw new Error(`Invalid text color: "${textColor}"`);
  }

  return [
    rule('.stat', {
      font: font('regular', 'body'),
      fill: textColor,
    }),
    firefoxFontSize(['.stat'], 'small'),
    rule('.stagger', { animation: 'fadeInAnimation 0.3s ease-in-out backwards' }),
    rule('.not_bold', { 'font-weight': CARD_STYLE.fontWeight.regular }),
    rule('.bold', { 'font-weight': CARD_STYLE.fontWeight.semibold }),
  ];
};

/**
 * Normalize incoming width (string or number) and clamp to minimum.
 *
 * @returns The normalized width value.
 */
const normalizeCardWidth = ({
  value,
  layout,
}: {
  value?: number | undefined;
  layout?: WakaTimeLayout | undefined;
}): number => {
  if (value === undefined) {
    return DEFAULT_CARD_WIDTH;
  }
  return Math.max(layout === 'compact' ? COMPACT_LAYOUT_MIN_WIDTH : MIN_CARD_WIDTH, value);
};

/**
 * Widens the card to what its rows need: a default width takes the narrowest step holding them,
 * an explicit `card_width` grows only as far as it must.
 *
 * @returns The card's width.
 */
const fitWidth = (width: number, asked: number | undefined, needed: number): number => {
  if (asked !== undefined) {
    return Math.max(width, Math.ceil(needed));
  }
  const step = Object.values(CARD_STYLE.width).find((candidate) => candidate >= needed);
  return Math.max(width, step ?? Math.ceil(needed));
};

/**
 * Renders WakaTime card.
 *
 * @returns WakaTime card SVG.
 */
const renderCard = (
  stats: Partial<WakaTimeData> = {},
  options: CardOptions<WakaTimeOptions> = {},
): string => {
  const {
    hide_title = false,
    hide_border = false,
    card_width,
    hide_langs,
    hide_progress,
    title,
    locale,
    layout,
    breakdown = [],
    border_radius,
    value_format = 'time',
    disable_animations,
  } = options;
  const breakdowns: Array<Breakdown> =
    breakdown.length > 0 ? [...new Set(breakdown)] : ['languages'];

  let width = normalizeCardWidth({ value: card_width, layout });

  const toHide = new Set((hide_langs ?? []).map((lang) => lowercaseTrim(lang)));

  /**
   * WakaTime sorts each list by time spent, so the first `langs_count` are the largest.
   *
   * @returns The entries one breakdown draws: unhidden, cut to `langs_count`, with time spent.
   */
  const entriesOf = (list: Array<WakaTimeDuration>): Array<WakaTimeDuration> =>
    recalculatePercentages(
      list.filter((lang) => !toHide.has(lowercaseTrim(lang.name))).slice(0, options.langs_count),
    ).filter((language) => language.hours || language.minutes);
  const sections = breakdowns
    .map((name) => ({ name, entries: entriesOf(stats[name] ?? []) }))
    .filter(({ entries }) => entries.length > 0);
  // a section dropped as empty leaves no label on the one left
  const sectioned = sections.length > 1;

  const t = localize(wakatimeCardLocales, locale);

  const commonT = localize(commonLocales, locale);
  const formatValue = langValueFormatter(value_format, locale);

  const { lightColors, darkColors } = getLightDarkColors(options);

  // The range's time leads, the number a top-languages card does not have. WakaTime totals
  // with and without its catch-all Other, so hiding Other takes the total without it.
  const otherHidden = breakdowns.includes('languages') && toHide.has('other');
  const { total, average, seconds } = otherHidden
    ? {
        total: stats.human_readable_total,
        average: stats.human_readable_daily_average,
        seconds: stats.total_seconds,
      }
    : {
        total: stats.human_readable_total_including_other_language || stats.human_readable_total,
        average:
          stats.human_readable_daily_average_including_other_language ||
          stats.human_readable_daily_average,
        seconds: stats.total_seconds_including_other_language ?? stats.total_seconds,
      };
  // an empty breakdown asked for, as a host leaving out editors, still has a range's time;
  // languages alone keep the default card's empty state
  const unlisted =
    breakdowns.some((name) => name !== 'languages') && sections.length === 0 && (seconds ?? 0) > 0;
  const headlineHeight =
    total && (sections.length > 0 || unlisted) ? CARD_STYLE.headline.height : 0;

  /** @returns Why the card lists nothing. */
  const emptyText = (): string => {
    if (!stats.is_coding_activity_visible) {
      return t.notPublic();
    }
    if (!stats.is_other_usage_visible) {
      return t.noCodeDetails();
    }
    if (unlisted) {
      return t.noEntries();
    }
    return t.noCodingActivity();
  };

  const isCompact = layout === 'compact';
  /** @returns How far a section's bar and legend, or its rows, reach below its top. */
  const bodyHeight = (count: number): number => {
    if (isCompact) {
      return Math.round(count / 2) * LINE_HEIGHT + COMPACT_LAYOUT_INK;
    }
    return (count - 1) * LINE_HEIGHT + CARD_STYLE.statRowInk;
  };

  // `above` carries the stagger on across sections
  const placed: Array<{
    name: Breakdown;
    entries: Array<WakaTimeDuration>;
    top: number;
    above: number;
  }> = [];
  let offset = 0;
  let above = 0;
  for (const section of sections) {
    const top = offset + (sectioned ? SECTION_LABEL_HEIGHT : 0);
    placed.push({ ...section, top, above });
    offset = top + bodyHeight(section.entries.length) + SECTION_GAP;
    above += section.entries.length;
  }
  // an empty card keeps one row's ink, for its message
  const content = sections.length > 0 ? offset - SECTION_GAP : bodyHeight(isCompact ? 0 : 1);

  /** @returns A section's body, drawn at its own top, under its label on a card drawing several. */
  const placeSection = ({ name, top }: (typeof placed)[number], body: Child): Child => {
    if (!sectioned) {
      return body;
    }
    return [
      el(
        'text',
        {
          'data-testid': `section-${name}`,
          class: 'section-label',
          x: CARD_STYLE.padding.x,
          y: top - SECTION_LABEL_HEIGHT + 12,
        },
        BREAKDOWN[name].section(t),
      ),
      el('g', { transform: `translate(0, ${top})` }, body),
    ];
  };

  /** How many `.heat-fill-*` ranks the compact layout paints. */
  const heatRanks = isCompact
    ? Math.max(
        0,
        ...sections.filter(({ name }) => !hasOwnColors(name)).map(({ entries }) => entries.length),
      )
    : 0;
  const lightRanks = rankPaints(lightColors.heat, heatRanks);

  let body: Array<Child>;

  // RENDER COMPACT LAYOUT
  if (isCompact) {
    const columns = measureCompactColumns({
      sections: sections.map(({ entries }) => entries),
      formatValue,
      width,
    });
    ({ width } = columns);
    const barWidth = width - 2 * COMPACT_LAYOUT_PROGRESSBAR_PADDING;

    body = [
      // one track masks every section, each drawn in its own translated group
      el(
        'mask',
        { id: 'rect-mask' },
        el('rect', {
          x: COMPACT_LAYOUT_PROGRESSBAR_PADDING,
          y: 0,
          width: barWidth,
          height: CARD_STYLE.bar.height,
          fill: 'white',
          rx: CARD_STYLE.bar.radius,
        }),
      ),
      placed.map((section) => {
        /** @returns How the entry at `index` is painted, its bar segment and its dot alike. */
        const paint = (language: WakaTimeLang, index: number): SegmentPaint =>
          segmentPaint(section.name, language.name, index, lightRanks);
        // segments stack end to end: [--][----][---]
        let progressOffset = COMPACT_LAYOUT_PROGRESSBAR_PADDING;
        return placeSection(section, [
          section.entries.map((language, index) => {
            const progress = (barWidth * language.percent) / 100;
            const x = progressOffset;
            progressOffset += progress;

            return el('rect', {
              mask: 'url(#rect-mask)',
              'data-testid': 'lang-progress',
              x,
              y: 0,
              width: progress,
              height: CARD_STYLE.bar.height,
              ...paint(language, index),
            });
          }),
          createLanguageTextNode({
            y: 25,
            langs: section.entries,
            paint,
            formatValue,
            rightX: columns.rightX,
          }),
        ]);
      }),
    ];
  } else {
    // a long name, as categories have, would run into its bar, so the bar gives up the room
    const room = Math.ceil(
      labelRoom(
        Math.max(
          0,
          ...sections.flatMap(({ entries }) =>
            entries.map(
              (language) =>
                measureText(`${language.name}:`, CARD_STYLE.fontSize.body) * CARD_STYLE.semiboldInk,
            ),
          ),
        ),
        false,
      ),
    );
    const shift = Math.max(0, room - LABEL_COLUMN);
    const hiddenValueX = Math.max(HIDDEN_PROGRESSBAR_PADDING, room);
    const widestValue = Math.max(
      0,
      ...sections.flatMap(({ entries }) =>
        entries.map((language) => measureText(formatValue(language), CARD_STYLE.fontSize.body)),
      ),
    );
    // an empty card has no row to make room for
    if (sections.length > 0) {
      const needed = hide_progress
        ? hiddenValueX + widestValue + 2 * CARD_STYLE.padding.x
        : TOTAL_TEXT_WIDTH + shift + MIN_BAR_WIDTH;
      width = fitWidth(width, card_width, needed);
    }
    const bar = hide_progress
      ? undefined
      : { x: LABEL_COLUMN + shift, width: width - TOTAL_TEXT_WIDTH - shift };
    const valueX = hide_progress ? hiddenValueX : width - TOTAL_TEXT_WIDTH + PROGRESSBAR_PADDING;

    body = placed.map((section) =>
      placeSection(
        section,
        flexLayout({
          items: section.entries.map((language, index) =>
            createTextNode({
              id: language.name,
              label: language.name,
              value: formatValue(language),
              index: section.above + index,
              percent: language.percent,
              valueX,
              bar,
            }),
          ),
          gap: LINE_HEIGHT,
          direction: 'column',
        }),
      ),
    );
  }
  let finalLayout: Array<Child> = [
    body,
    sections.length === 0 && noCodingActivityNode({ text: emptyText() }),
  ];

  const naturalHeight =
    CARD_STYLE.padding.bodyOffsetY + headlineHeight + content + CARD_STYLE.padding.bottom;
  // A short language list would otherwise draw a stub card, so 150 is the normal layout's floor.
  const height = isCompact ? naturalHeight : Math.max(naturalHeight, 150);

  let headlineDescription = '';
  if (total && headlineHeight > 0) {
    const averageText = average ? t.dailyAverage({ time: average }) : '';
    headlineDescription = averageText
      ? `${t.totalWithAverage({ total, average: averageText })} `
      : `${t.totalAlone({ total })} `;
    const averageX =
      CARD_STYLE.padding.x +
      measureText(total, CARD_STYLE.fontSize.display) * CARD_STYLE.semiboldInk +
      CARD_STYLE.headline.gap;
    // a card too narrow for the average keeps it in the description alone
    const averageFits =
      averageX + measureText(averageText, CARD_STYLE.fontSize.small) <=
      width - CARD_STYLE.padding.x;
    finalLayout = [
      el(
        'g',
        { 'data-testid': 'headline' },
        el(
          'text',
          {
            'data-testid': 'total',
            class: 'headline-total',
            x: CARD_STYLE.padding.x,
            y: CARD_STYLE.headline.baseline,
          },
          total,
        ),
        averageText &&
          averageFits &&
          el(
            'text',
            {
              'data-testid': 'daily-average',
              class: 'headline-average',
              x: Math.round(averageX),
              y: CARD_STYLE.headline.baseline,
            },
            averageText,
          ),
      ),
      el('g', { transform: `translate(0, ${headlineHeight})` }, finalLayout),
    ];
  }

  /** @returns The one breakdown the card draws, which names it; languages' title is the general one. */
  const titled = (): Breakdown => {
    const drawn = sections.length > 0 ? sections.map(({ name }) => name) : breakdowns;
    if (drawn.length === 1 && drawn[0]) {
      return drawn[0];
    }
    return 'languages';
  };
  let titleText = BREAKDOWN[titled()].title(t);
  switch (stats.range) {
    case 'last_7_days':
      titleText += ` (${t.last7Days()})`;
      break;

    case 'last_30_days':
      titleText += ` (${t.last30Days()})`;
      break;

    case 'last_6_months':
      titleText += ` (${t.last6Months()})`;
      break;

    case 'last_year':
      titleText += ` (${commonT.lastYear()})`;
      break;

    case 'all_time':
      titleText += ` (${t.allTime()})`;
      break;

    default:
      break;
  }

  const sectionsText = sections
    .map(({ name, entries }) => {
      const list = entries.map((lang) => `${lang.name}: ${formatValue(lang)}`).join(', ');
      if (!sectioned) {
        return list;
      }
      return t.sectionDescription({ section: BREAKDOWN[name].section(t), list });
    })
    .join(' ');

  // `role="img"` hides the inner text from assistive tech, so everything the card
  // shows has to be repeated in its description.
  const card = new Card({
    title: title ?? titleText,
    titlePrefixIcon: CARD_ICON.wakatime,
    width,
    height,
    border_radius,
    colors: { light: lightColors, dark: darkColors },
    description: headlineDescription + (sections.length > 0 ? sectionsText : emptyText()),
    hideBorder: hide_border,
    hideTitle: hide_title,
    animations: !disable_animations,
    css: ({ textColor, titleColor, progBarBgColor, heat }): Array<CssChild> => [
      getStyles({ textColor }),
      atRule(
        '@keyframes slideInAnimation',
        rule('from', { width: 0 }),
        // Invalid on purpose — `calc` needs spaces around its `-`. Browsers drop the
        // declaration and animate to the rect's own width, which is the reveal the mask wants.
        rule('to', { width: 'calc(100%-100px)' }),
      ),
      GROW_WIDTH_KEYFRAMES,
      rule('.lang-name', { font: font('regular', 'micro'), fill: textColor }),
      rule('#rect-mask rect', { animation: 'slideInAnimation 1s ease-in-out backwards' }),
      rule('.lang-progress', {
        animation: 'growWidthAnimation 0.6s ease-in-out backwards',
        fill: HEAT_PAINT.line,
      }),
      rule('.progress-background', { fill: progBarBgColor }),
      rankPaints(heat, heatRanks).map((paint, index) => rule(`.heat-fill-${String(index)}`, paint)),
      sectioned
        ? rule('.section-label', {
            font: font('semibold', 'small'),
            fill: textColor,
            opacity: 0.75,
          })
        : [],
      rule('.headline-total', { font: font('semibold', 'display'), fill: titleColor }),
      rule('.headline-average', { font: font('regular', 'small'), fill: textColor, opacity: 0.75 }),
    ],
  });

  return card.render(el('svg', { x: 0, y: 0, width: '100%' }, finalLayout));
};

/**
 * The card, and the values each of its options accepts, keyed by the option's own name.
 * They ride on the renderer so a list cannot be found without what draws it;
 * the api handler forwards them onto its own export, which is what a UI reads.
 */
const renderWakatimeCard = Object.assign(renderCard, {
  OPTIONS: {
    layout: WAKATIME_LAYOUTS,
    breakdown: BREAKDOWNS,
    value_format: VALUE_FORMATS,
  },
});

export { renderWakatimeCard };
