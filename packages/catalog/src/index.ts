/**
 * @file What each card accepts: every option's name, label, kind and accepted values.
 *
 * The core schemas validate these params;
 * this catalog is what makes them navigable, so it carries the prose a schema has no room for
 * and reads each param's kind and choices from the schema itself.
 * It is a package of its own so that reading a card's options costs core and nothing else:
 * the CLI's prompts and the site's anvil are two forms over this one list.
 */

import {
  contributedTo,
  gist,
  org,
  orgActivity,
  orgCalendar,
  pin,
  stats,
  topLangs,
  wakatime,
} from '@stats-forge/github-stats-forge-core/api';
import type {
  ApiResult,
  CardConfig,
  ParamKind,
  ParamShape,
} from '@stats-forge/github-stats-forge-core/api';

/**
 * The saved card file format, so a later change to it can be migrated rather than guessed at.
 * A file naming a higher number was written by a newer CLI and is refused.
 */
export const CARD_FILE_VERSION = 1;

/** How a param is asked for, and how the answer becomes a query string value: core's own word for it. */
export type OptionKind = ParamKind;

/**
 * Which kinds are numeric, and how finely each moves.
 * The split follows core's own: a param it reads with `intParam` is an `integer`,
 * one it reads with `numberParam` a `number`.
 */
const NUMERIC_STEP: Partial<Record<OptionKind, 1 | 'any'>> = { integer: 1, number: 'any' };

/**
 * Read by both forms over these options, so neither can decide on its own what is numeric.
 * The vocabulary is `<input type="number">`'s, which `@inquirer/number` happens to share.
 *
 * @returns The step the option moves in, or `undefined` when it is not a number at all.
 */
export const numericStep = (kind: OptionKind): 1 | 'any' | undefined => NUMERIC_STEP[kind];

/** One param of one card: its `kind`, `choices` and `aliases` are core's, the prose the catalog's. */
export interface CardField extends ParamShape {
  /** Query param the answer is written to. */
  name: string;
  /** What the prompt asks. */
  label: string;
  /** Shown under the prompt, for anything the label cannot say. */
  hint?: string;
  /** What it does, in markdown. */
  description: string;
}

/** Which section of the option menu a param sits in. */
export type OptionGroup = 'data' | 'display' | 'text' | 'colors';

/**
 * The menu's sections, in the order it shows them.
 * A section no option sits under is dropped, so a card that counts nothing has none.
 */
export const OPTION_GROUPS: ReadonlyArray<{ group: OptionGroup; label: string }> = [
  { group: 'data', label: 'What it counts' },
  { group: 'display', label: 'What it shows' },
  { group: 'text', label: 'Text and size' },
  { group: 'colors', label: 'Theme and border' },
];

/** One optional param of one card. It is required so a new option cannot go ungrouped. */
export interface CardOption extends CardField {
  group: OptionGroup;
  /** The values it offers, or the format of a free one, in markdown. */
  accepts: string;
  /** Shared between cards, so the site documents it once rather than on each card's page. */
  common?: true;
}

/** A card, its params, and the core handler that renders it. */
export interface CardKind {
  id: string;
  label: string;
  /** Whether rendering it calls the GitHub API, and so needs a token. */
  needsToken: boolean;
  /** Asked first, before the menu opens, so no section applies to them. */
  required: ReadonlyArray<CardField>;
  /** Everything else, navigable in any order. */
  options: ReadonlyArray<CardOption>;
  /** @returns The rendered card, or the rendered error. */
  render: (query: Record<string, string>, config: CardConfig) => Promise<ApiResult>;
}

/** What the catalog says of a param, before core's shape of it is added. */
type FieldSpec = Omit<CardField, keyof ParamShape>;
type OptionSpec = Omit<CardOption, keyof ParamShape | 'accepts'> & {
  /** Only for what core's shape of the param does not say. */
  accepts?: string;
};

interface CardSpec extends Omit<CardKind, 'required' | 'options' | 'render'> {
  required: ReadonlyArray<FieldSpec>;
  options: ReadonlyArray<OptionSpec>;
  render: CardKind['render'] & { PARAMS: Readonly<Record<string, ParamShape>> };
}

/** The theme and the border, which every card accepts. */
const COMMON_OPTIONS: ReadonlyArray<OptionSpec> = [
  {
    name: 'theme',
    label: 'Theme',
    group: 'colors',
    hint: 'One name, or a light,dark pair; an unknown name is an error',
    accepts: 'a theme, or a `light,dark` pair',
    description: 'Every color on the card',
    common: true,
  },
  {
    name: 'border_radius',
    label: 'Border radius',
    group: 'colors',
    description: 'How round the corners are; `0` is square',
    common: true,
  },
  {
    name: 'hide_border',
    label: 'Hide the border',
    group: 'colors',
    description: 'Draw the card with no border',
    common: true,
  },
];

/**
 * The two ends of a card's date range, `range` ending the sentence "Start of the range …".
 *
 * @returns The pair, naming what it counts.
 */
const rangeOptions = (
  counted: string,
  range: string,
  prefix: '' | 'pushed_' = '',
): ReadonlyArray<OptionSpec> => {
  const shared = {
    group: 'data',
    hint: 'A year, a month or a day: 2024, 2024-03, 2024-03-15',
    accepts: '`2024`, `2024-03`, `2024-03-15`',
  } as const;
  return [
    {
      name: `${prefix}from`,
      label: `Count ${counted} from`,
      description: `Start of the range ${range}`,
      ...shared,
    },
    {
      name: `${prefix}to`,
      label: `Count ${counted} up to`,
      description: `End of the range ${range}`,
      ...shared,
    },
  ];
};

const LOCALE_OPTION: OptionSpec = {
  name: 'locale',
  label: 'Locale',
  group: 'text',
  accepts: 'a language code, such as `es`',
  description: "The language of the card's own words",
  common: true,
};

const DISABLE_ANIMATIONS_OPTION: OptionSpec = {
  name: 'disable_animations',
  label: 'Disable the animations',
  group: 'text',
  description:
    'Draw the card in its final state, for anywhere that replays it on scroll or where motion is unwelcome',
  common: true,
};

const CARD_WIDTH_OPTION: OptionSpec = {
  name: 'card_width',
  label: 'Card width',
  group: 'text',
  description: 'Card width in pixels',
  common: true,
};

const TITLE_OPTIONS: ReadonlyArray<OptionSpec> = [
  {
    name: 'title',
    label: 'Card title',
    group: 'text',
    accepts: 'any text',
    description: 'Replace the title',
    common: true,
  },
  {
    name: 'hide_title',
    label: 'Hide the title',
    group: 'text',
    description: 'Leave the title out',
    common: true,
  },
  CARD_WIDTH_OPTION,
];

const NUMBER_OPTIONS: ReadonlyArray<OptionSpec> = [
  {
    name: 'number_format',
    label: 'Number format',
    group: 'text',
    description: '`short` writes `1.5k`, `long` writes `1500`',
    common: true,
  },
  {
    name: 'number_precision',
    label: 'Decimals kept when abbreviating',
    group: 'text',
    accepts: '`0` to `2`',
    description: 'Decimals kept when abbreviating',
    common: true,
  },
];

/** What the organization cards share, in the same words. */
const ORG_FIELD: FieldSpec = {
  name: 'org',
  label: 'GitHub organization',
  description: "The organization's login — the name in `github.com/<org>`",
};

const ORG_HIDE_OPTION: OptionSpec = {
  name: 'hide',
  label: 'Stats to hide',
  group: 'display',
  description: 'Leave these stats out',
};

const ORG_SHOW_ICONS_OPTION: OptionSpec = {
  name: 'show_icons',
  label: 'Show the stat icons',
  group: 'display',
  description: 'Show an icon beside each stat (on by default)',
};

const HIDE_PROGRESS_OPTION: OptionSpec = {
  name: 'hide_progress',
  label: 'Hide the progress bars',
  group: 'display',
  description: 'Drop the bars and keep the names',
};

const EXCLUDE_REPO_OPTION: OptionSpec = {
  name: 'exclude_repo',
  label: 'Repositories to exclude',
  group: 'data',
  accepts: '`owner/name` or `name`',
  description: 'Repositories to leave out',
};

const CARDS: ReadonlyArray<CardSpec> = [
  {
    id: 'stats',
    label: 'Stats — commits, PRs, issues, reviews and a rank',
    needsToken: true,
    required: [
      {
        name: 'username',
        label: 'GitHub username',
        description: 'The GitHub login to draw stats for',
      },
    ],
    options: [
      {
        name: 'show',
        label: 'Extra stats to show',
        group: 'display',
        description: 'Extra stats to draw',
      },
      {
        name: 'hide',
        label: 'Stats to hide',
        group: 'display',
        description: 'Default stats to leave out',
      },
      {
        name: 'show_icons',
        label: 'Show the stat icons',
        group: 'display',
        description: 'Draw an icon beside each stat',
      },
      {
        name: 'hide_rank',
        label: 'Hide the rank circle',
        group: 'display',
        description: 'Leave out the rank circle',
      },
      {
        name: 'rank_icon',
        label: 'Rank indicator',
        group: 'display',
        description: 'What the rank circle shows',
      },
      {
        name: 'layout',
        label: 'Layout',
        group: 'display',
        hint: 'Two columns suit a card showing many extra stats',
        description: 'One column of rows, or two side by side',
      },
      {
        name: 'include_all_commits',
        label: 'Count commits of all time',
        group: 'data',
        description: 'Count commits of all time rather than the counted range',
      },
      ...rangeOptions('commits', 'commits, reviews and contributions are counted in'),
      { ...EXCLUDE_REPO_OPTION, description: 'Repositories to leave out of the totals' },
      {
        name: 'scope',
        label: 'Where the search-based stats count',
        group: 'data',
        hint: 'owner/name for a repository, owner/* for everything an owner holds',
        description: 'Where the search-based stats count',
        accepts: '`owner/name` `owner/*`',
      },
      {
        name: 'affiliation',
        label: 'Owner affiliations to include',
        group: 'data',
        description: 'Which repositories count towards the stars and the rank',
      },
      {
        name: 'include_own_repos',
        label: 'Count contributions to your own repositories',
        group: 'data',
        description: 'Count contributions to your own repositories',
      },
      ...TITLE_OPTIONS,
      ...NUMBER_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: stats,
  },
  {
    id: 'top-langs',
    label: 'Top languages — the languages you write most',
    needsToken: true,
    required: [
      {
        name: 'username',
        label: 'GitHub username',
        description: 'The GitHub login to read languages for',
      },
    ],
    options: [
      { name: 'layout', label: 'Layout', group: 'display', description: 'The shape of the card' },
      {
        name: 'langs_count',
        label: 'Languages to show',
        group: 'data',
        description: 'How many languages to name before Other',
      },
      {
        name: 'hide_langs',
        label: 'Languages to hide',
        group: 'data',
        accepts: 'language names',
        description: 'Languages to leave out',
      },
      EXCLUDE_REPO_OPTION,
      {
        name: 'size_weight',
        label: "Weight given to a language's size",
        group: 'data',
        description: "Weight given to a language's size",
      },
      {
        name: 'count_weight',
        label: 'Weight given to its repository count',
        group: 'data',
        description: 'Weight given to its repository count',
      },
      {
        name: 'value_format',
        label: 'Show values as',
        group: 'display',
        description: 'What the value beside each language reads',
      },
      HIDE_PROGRESS_OPTION,
      {
        name: 'hide_values',
        label: 'Hide the values',
        group: 'display',
        description: 'Drop the numbers',
      },
      {
        name: 'affiliation',
        label: 'Owner affiliations to include',
        group: 'data',
        description: 'Which repositories count',
      },
      {
        name: 'notebooks',
        label: 'Count Jupyter notebooks by',
        group: 'data',
        description: 'How notebooks count',
      },
      ...rangeOptions('repositories last pushed', 'repositories were last pushed to in', 'pushed_'),
      ...TITLE_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: topLangs,
  },
  {
    id: 'pin',
    label: 'Repository pin — one repository',
    needsToken: true,
    required: [
      { name: 'username', label: 'GitHub username', description: "The owner's GitHub login" },
      {
        name: 'repo',
        label: 'Repository name',
        description: 'The repository name, without the owner',
      },
    ],
    options: [
      {
        name: 'show_owner',
        label: 'Show the owner',
        group: 'display',
        description: "Put the owner's login above the repository name",
      },
      {
        name: 'show',
        label: 'Extra stats to show',
        group: 'display',
        description: 'Topics and extra counts to draw',
      },
      {
        name: 'show_icons',
        label: 'Show the stat icons',
        group: 'display',
        description: 'Draw an icon beside each count',
      },
      {
        name: 'description_lines_count',
        label: 'Lines the description wraps to',
        group: 'text',
        description: 'Lines the description wraps to, then is cut',
      },
      CARD_WIDTH_OPTION,
      ...NUMBER_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: pin,
  },
  {
    id: 'org',
    label: 'Organization — an organization and the totals of its public repositories',
    needsToken: true,
    required: [ORG_FIELD],
    options: [
      {
        name: 'show',
        label: 'Extra stats to show',
        group: 'display',
        description: 'Draw these stats as well',
      },
      ORG_HIDE_OPTION,
      ORG_SHOW_ICONS_OPTION,
      {
        name: 'hide_description',
        label: "Hide the organization's description",
        group: 'display',
        description: "Leave the organization's description out",
      },
      ...TITLE_OPTIONS,
      ...NUMBER_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: org,
  },
  {
    id: 'org-activity',
    label: 'Organization activity — what an organization did over a window',
    needsToken: true,
    required: [ORG_FIELD],
    options: [
      {
        name: 'days',
        label: 'Days to count',
        group: 'data',
        hint: 'The window ends today; 30 by default. Leave it out to count from and up to dates',
        description: 'Days the window covers (30 by default)',
        accepts: '`1` to `365`',
      },
      ...rangeOptions('activity', 'activity is counted in, instead of `days`'),
      {
        name: 'show',
        label: 'Extra stats to show',
        group: 'display',
        hint: 'Commits cost a second request to GitHub',
        description: 'Draw these stats as well',
      },
      ORG_HIDE_OPTION,
      ORG_SHOW_ICONS_OPTION,
      ...TITLE_OPTIONS,
      ...NUMBER_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: orgActivity,
  },
  {
    id: 'org-calendar',
    label: 'Organization calendar — what an organization did, week by week',
    needsToken: true,
    required: [ORG_FIELD],
    options: [
      {
        name: 'count',
        label: 'What each week counts',
        group: 'data',
        hint: 'Pull requests merged by default; the issue counts need a token that reads issues',
        description: 'What each week counts',
      },
      {
        name: 'weeks',
        label: 'Weeks to cover',
        group: 'data',
        hint: 'Up to 9, ending today',
        description: 'Weeks the row covers (9 by default)',
        accepts: '`1` to `9`',
      },
      ...TITLE_OPTIONS,
      ...NUMBER_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: orgCalendar,
  },
  {
    id: 'contributed-to',
    label: 'Contributed to — repositories you work on, ranked',
    needsToken: true,
    required: [
      {
        name: 'username',
        label: 'GitHub username',
        description: 'The GitHub login to read contributions for',
      },
    ],
    options: [
      {
        name: 'repos_count',
        label: 'Repositories to show',
        group: 'data',
        description: 'How many repositories to list',
      },
      {
        name: 'include_own_repos',
        label: 'Include your own repositories',
        group: 'data',
        description: "Count your own repositories too, not only other people's",
      },
      { ...EXCLUDE_REPO_OPTION, hint: 'Each one an owner/name, or just the name' },
      ...rangeOptions('contributions', 'contributions are counted in'),
      {
        name: 'hide_years',
        label: 'Hide the year marks',
        group: 'display',
        hint: 'One mark per contribution year, filled for the years that repo got one',
        description: 'Drop the per-year marks',
      },
      ...TITLE_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: contributedTo,
  },
  {
    id: 'gist',
    label: 'Gist pin — one gist',
    needsToken: true,
    required: [
      {
        name: 'id',
        label: 'Gist ID',
        description: "The gist id — the hash at the end of the gist's URL",
      },
    ],
    options: [
      {
        name: 'show_owner',
        label: 'Show the owner',
        group: 'display',
        description: "Put the owner's login above the gist name",
      },
      DISABLE_ANIMATIONS_OPTION,
      LOCALE_OPTION,
    ],
    render: gist,
  },
  {
    id: 'wakatime',
    label: 'WakaTime — coding time per language, editor, system or category',
    needsToken: false,
    required: [
      { name: 'username', label: 'WakaTime username', description: 'The WakaTime username' },
    ],
    options: [
      { name: 'layout', label: 'Layout', group: 'display', description: 'The shape of the card' },
      {
        name: 'value_format',
        label: 'Show values as',
        group: 'display',
        description: 'Whether an entry reads as hours or as a share',
      },
      {
        name: 'breakdown',
        label: 'Split the time by',
        group: 'data',
        description: 'What the time is split by, one section each; `languages` when unset',
      },
      {
        name: 'langs_count',
        label: 'How many to show',
        group: 'data',
        description: 'How many languages, or entries of each `breakdown`, to show',
      },
      {
        name: 'hide_langs',
        label: 'Names to hide',
        group: 'data',
        accepts: 'names',
        description: 'Languages, or entries of the `breakdown`, to leave out',
      },
      HIDE_PROGRESS_OPTION,
      ...TITLE_OPTIONS,
      DISABLE_ANIMATIONS_OPTION,
      {
        name: 'range',
        label: 'Time range',
        group: 'data',
        hint: "The profile's own default when unset; WakaTime shares only the ranges it makes public",
        description: 'The window counted, named in the title',
      },
      {
        name: 'wakatime_host',
        label: 'WakaTime instance',
        group: 'data',
        hint: 'Defaults to wakatime.com',
        accepts: 'a hostname',
        description: 'A self-hosted WakaTime, e.g. Wakapi or Hakatime, that the instance lists',
      },
      LOCALE_OPTION,
    ],
    render: wakatime,
  },
];

/** @returns What the param takes, as far as core says. */
const accepted = ({ kind, choices }: ParamShape): string | undefined => {
  if (choices) {
    const offered = choices.map((choice) => `\`${choice}\``).join(' ');
    return kind === 'list' ? `any of ${offered}` : offered;
  }
  switch (kind) {
    case 'boolean':
      return '`true` `false`';
    case 'integer':
      return 'a whole number';
    case 'number':
      return 'a number';
    default:
      return undefined;
  }
};

/**
 * Every card, with the options every card shares beside its own.
 * The shared ones come first so the theme heads the colors section,
 * which is where a card's own color options land behind it.
 */
export const cards: ReadonlyArray<CardKind> = CARDS.map((card) => {
  const shaped = <T extends FieldSpec>(field: T): T & ParamShape => {
    const shape = card.render.PARAMS[field.name];
    if (!shape) {
      throw new Error(`The ${card.id} card asks for "${field.name}", which core never reads`);
    }
    return { ...field, ...shape };
  };
  return {
    ...card,
    required: card.required.map((field) => shaped(field)),
    options: [...COMMON_OPTIONS, ...card.options].map((spec) => {
      const option = shaped(spec);
      const accepts = option.accepts ?? accepted(option);
      if (accepts === undefined) {
        throw new Error(`Nothing says what the ${card.id} card's "${option.name}" accepts`);
      }
      return { ...option, accepts };
    }),
  };
});

/**
 * @returns The card, or `undefined` when nothing renders under that name.
 */
export const findCard = (id: string): CardKind | undefined => cards.find((card) => card.id === id);

/** @returns Each required answer given, in order, so a pin names its owner and its repository. */
const requiredAnswers = (
  card: CardKind,
  query: Readonly<Record<string, string | undefined>>,
): Array<string> =>
  card.required.map(({ name }) => query[name] ?? '').filter((answer) => answer !== '');

/** @returns What the card is about, as `owner/repo` for a pin, or `''` when nothing is given. */
export const cardSubject = (
  card: CardKind,
  query: Readonly<Record<string, string | undefined>>,
): string => requiredAnswers(card, query).join('/');

/**
 * Shared by the CLI and the anvil, so a card and its saved file are named alike wherever they
 * were made. Anything a file system reads specially is dropped from each answer.
 *
 * @returns `<answers>-<card>`, or the card's id alone when no answer is given.
 */
export const cardFileStem = (
  card: CardKind,
  query: Readonly<Record<string, string | undefined>>,
): string => {
  const slugs = requiredAnswers(card, query)
    .map((answer) => answer.replaceAll(/[^\w.-]+/g, '-').replaceAll(/^[.-]+|[.-]+$/g, ''))
    .filter((slug) => slug !== '');
  return [...slugs, card.id].join('-');
};

/** @returns The saved card file: its version, the card, then the options it was saved with. */
export const savedCardText = (card: CardKind, options: Readonly<Record<string, string>>): string =>
  `${JSON.stringify({ version: CARD_FILE_VERSION, card: card.id, ...options }, undefined, 2)}\n`;
