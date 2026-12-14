import { CARD_STYLE, getCardColors, measureText } from '@stats-forge/card-kit';
import { screen } from '@testing-library/dom';
import { describe, expect, it } from 'vitest';

import { renderWakatimeCard } from '../src/cards/wakatime/index.ts';
import { getLanguageColor } from '../src/common/languageColors.ts';
import type { WakaTimeData, WakaTimeDuration } from '../src/fetchers/wakatime/types.ts';

import { cssValue, draw, exactly, translateOf, xOf } from './_card.ts';
import { wakaTimeData } from './_wakatime.ts';

/** @returns Where a compact label's ink ends across the card. */
const rightEdge = (label: HTMLElement): number => xOf(label) + measureText(label.textContent, 11);

/** A profile with no time in its range. */
const noActivity: WakaTimeData = {
  ...wakaTimeData.data,
  languages: [],
  total_seconds: 0,
  total_seconds_including_other_language: 0,
};

describe('Test Render WakaTime Card', () => {
  it('should render correctly', () => {
    const card = renderWakatimeCard(wakaTimeData.data);
    expect(card).toMatchSnapshot();
  });

  it.each(['normal', 'compact'] as const)(
    "should lead the %s layout with the range's total and its daily average",
    (layout) => {
      const card = draw(renderWakatimeCard(wakaTimeData.data, { layout }));

      expect(screen.getByTestId('total')).toHaveTextContent(exactly('22 hrs 40 mins'));
      expect(screen.getByTestId('daily-average')).toHaveTextContent(exactly('4 hrs 32 mins a day'));
      expect(card.querySelector('desc')).toHaveTextContent(
        /^22 hrs 40 mins, 4 hrs 32 mins a day\. /u,
      );
    },
  );

  it('should total without Other once Other is hidden', () => {
    const card = draw(renderWakatimeCard(wakaTimeData.data, { hide_langs: ['other'] }));

    expect(screen.getByTestId('total')).toHaveTextContent(exactly('22 hrs 21 mins'));
    expect(screen.getByTestId('daily-average')).toHaveTextContent(exactly('4 hrs 28 mins a day'));
    expect(card.querySelector('desc')).toHaveTextContent(
      /^22 hrs 21 mins, 4 hrs 28 mins a day\. /u,
    );
  });

  it('should keep the daily average in the description alone on a card too narrow to draw it', () => {
    const card = draw(
      renderWakatimeCard(wakaTimeData.data, { card_width: 250, hide_progress: true }),
    );

    expect(screen.getByTestId('total')).toBeInTheDocument();
    expect(screen.queryByTestId('daily-average')).not.toBeInTheDocument();
    expect(card.querySelector('desc')).toHaveTextContent(
      /^22 hrs 40 mins, 4 hrs 32 mins a day\. /u,
    );
  });

  it('should fit its headline into the floor rather than stack it on top', () => {
    const [first] = wakaTimeData.data.languages;
    const card = draw(
      renderWakatimeCard({ ...wakaTimeData.data, languages: first ? [first] : [] }),
    );

    expect(screen.getByTestId('headline')).toBeInTheDocument();
    expect(card).toHaveAttribute('height', '150');
  });

  it('should draw no headline when there is no activity to total', () => {
    const card = draw(renderWakatimeCard(noActivity));

    expect(screen.queryByTestId('headline')).not.toBeInTheDocument();
    expect(card).toHaveAttribute('height', '150');
  });

  it('should keep the headline over the rows when the payload has no seconds', () => {
    const {
      total_seconds: _seconds,
      total_seconds_including_other_language: _secondsWithOther,
      ...untimed
    } = wakaTimeData.data;
    draw(renderWakatimeCard(untimed));

    expect(screen.getByTestId('total')).toBeInTheDocument();
  });

  it.each<[string, Parameters<typeof renderWakatimeCard>[1]]>([
    ['unset', {}],
    ['languages', { breakdown: ['languages'] }],
  ])(
    'should say there was no activity, with no headline, when the languages list is empty and breakdown is %s',
    (_name, options) => {
      draw(renderWakatimeCard({ ...wakaTimeData.data, languages: [] }, options));

      expect(screen.queryByTestId('headline')).not.toBeInTheDocument();
      expect(document.querySelector('.stat')).toHaveTextContent(
        exactly('No coding activity this week'),
      );
    },
  );

  it('should keep a card_width whose bars fit, as the compact step', () => {
    const card = draw(renderWakatimeCard(wakaTimeData.data, { card_width: 300 }));

    expect(card).toHaveAttribute('width', '300');
  });

  it('should widen a card too narrow for its bars to the compact step', () => {
    const card = draw(renderWakatimeCard(wakaTimeData.data, { card_width: 250 }));

    expect(card).toHaveAttribute('width', '300');
  });

  it('should keep the width of a card with no rows to make room for', () => {
    const card = draw(renderWakatimeCard(noActivity, { card_width: 250 }));

    expect(card).toHaveAttribute('width', '250');
  });

  it("should paint the compact chart in GitHub's language colors", () => {
    draw(renderWakatimeCard(wakaTimeData.data, { layout: 'compact' }));

    const names = screen
      .getAllByTestId('lang-name')
      .map((label) => label.textContent.split(' - ')[0]);
    const segments = screen.getAllByTestId('lang-progress');
    for (const [index, segment] of segments.entries()) {
      expect(segment).toHaveAttribute('fill', getLanguageColor(names[index] ?? ''));
    }
  });

  it("should draw the bars' track in the theme's track color, not the text's", () => {
    draw(renderWakatimeCard(wakaTimeData.data, { theme: 'ember_dark' }));

    expect(cssValue('.progress-background', 'fill')).toBe(
      getCardColors('ember_dark').progBarBgColor,
    );
  });

  it('should render correctly with compact layout', () => {
    const card = renderWakatimeCard(wakaTimeData.data, { layout: 'compact' });

    expect(card).toMatchSnapshot();
  });

  it('should render correctly with compact layout when langs_count is set', () => {
    const card = renderWakatimeCard(wakaTimeData.data, {
      layout: 'compact',
      langs_count: 2,
    });

    expect(card).toMatchSnapshot();
  });

  it('should keep the compact layout progress bar centered', () => {
    const card_width = 600;
    draw(renderWakatimeCard(wakaTimeData.data, { layout: 'compact', card_width }));

    // the track keeps the card's own padding on both sides
    const track = document.querySelector('#rect-mask rect');
    expect(track).toHaveAttribute('x', String(CARD_STYLE.padding.x));
    expect(track).toHaveAttribute('width', String(card_width - 2 * CARD_STYLE.padding.x));

    // and the stacked segments start where it does, rather than under its left edge
    expect(screen.getAllByTestId('lang-progress')[0]).toHaveAttribute(
      'x',
      String(CARD_STYLE.padding.x),
    );
  });

  it.each([undefined, 400])(
    'should keep long compact labels clear of each other and inside the card (card_width %s)',
    (card_width) => {
      const data: WakaTimeData = {
        ...wakaTimeData.data,
        languages: wakaTimeData.data.languages.map((lang) => ({
          ...lang,
          name: `${lang.name} With An Extended And Very Long Name`,
        })),
      };
      const width = Number(
        draw(renderWakatimeCard(data, { layout: 'compact', card_width })).getAttribute('width'),
      );

      // languages alternate between the columns, left first
      const labels = screen.getAllByTestId('lang-name');
      const left = labels.filter((_, index) => index % 2 === 0);
      const right = labels.filter((_, index) => index % 2 === 1);

      expect(Math.max(...left.map((label) => rightEdge(label)))).toBeLessThan(
        Math.min(...right.map((label) => xOf(label))),
      );
      expect(Math.max(...right.map((label) => rightEdge(label)))).toBeLessThanOrEqual(
        width - CARD_STYLE.padding.x,
      );
    },
  );

  it("should leave the caller's percentages as they were", () => {
    // its own percentages, so dropping the last always rescales the rest
    const data: WakaTimeData = {
      ...wakaTimeData.data,
      languages: wakaTimeData.data.languages.map((lang, index) => ({
        ...lang,
        percent: 50 - index * 10,
      })),
    };
    const percents = data.languages.map(({ percent }) => percent);

    renderWakatimeCard(data, { layout: 'compact', langs_count: 2 });

    expect(data.languages.map(({ percent }) => percent)).toStrictEqual(percents);
  });

  it('should move the compact right column out by half of what a card_width adds', () => {
    draw(renderWakatimeCard(wakaTimeData.data, { layout: 'compact', card_width: 600 }));

    // 230 on the default 500, plus half the extra 100
    expect(screen.getAllByTestId('lang-name')[1]?.parentElement).toHaveAttribute(
      'transform',
      'translate(280, 25)',
    );
  });

  it('should hide languages when hide is passed', () => {
    draw(
      renderWakatimeCard(wakaTimeData.data, {
        hide_langs: ['YAML', 'Other'],
      }),
    );

    expect(screen.queryByTestId(/YAML/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId(/Other/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId(/TypeScript/i)).toBeInTheDocument();
  });

  it.each([
    ['last_7_days', 'WakaTime Stats (last 7 days)'],
    ['last_30_days', 'WakaTime Stats (last 30 days)'],
    ['last_6_months', 'WakaTime Stats (last 6 months)'],
    ['last_year', 'WakaTime Stats (last year)'],
    ['all_time', 'WakaTime Stats (all time)'],
    ['', 'WakaTime Stats'],
  ])('names the range %j in its title', (range, title) => {
    draw(renderWakatimeCard({ ...wakaTimeData.data, range }));

    expect(document.querySelector('.header')).toHaveTextContent(exactly(title));
  });

  it('should render translations', () => {
    draw(renderWakatimeCard({}, { locale: 'zh-cn' }));
    expect(document.querySelector('.header')).toHaveTextContent(exactly('WakaTime 周统计'));
    expect(document.querySelector('text.stat.bold')).toHaveTextContent(
      exactly('WakaTime 用户个人资料未公开'),
    );
  });

  it('should render without rounding', () => {
    draw(
      renderWakatimeCard(wakaTimeData.data, {
        border_radius: 0,
      }),
    );
    expect(document.querySelector('rect')).toHaveAttribute('rx', '0');
    draw(renderWakatimeCard(wakaTimeData.data, {}));
    expect(document.querySelector('rect')).toHaveAttribute('rx', '14');
  });

  it('should show "no coding activity this week" message when there has not been activity', () => {
    draw(renderWakatimeCard(noActivity, {}));
    expect(document.querySelector('.stat')).toHaveTextContent(
      exactly('No coding activity this week'),
    );
  });

  it('should show "no coding activity this week" message when using compact layout and there has not been activity', () => {
    draw(
      renderWakatimeCard(noActivity, {
        layout: 'compact',
      }),
    );
    expect(document.querySelector('.stat')).toHaveTextContent(
      exactly('No coding activity this week'),
    );
  });

  it('should draw empty bars, not NaN, when every share rounds to 0%', () => {
    const data: WakaTimeData = {
      ...wakaTimeData.data,
      languages: [
        {
          digital: '0:03',
          hours: 0,
          minutes: 3,
          name: 'Go',
          percent: 0,
          text: '3 mins',
          total_seconds: 180,
        },
      ],
    };
    draw(renderWakatimeCard(data, { layout: 'compact', value_format: 'percent' }));

    expect(screen.getByTestId('lang-name')).toHaveTextContent(exactly('Go - 0.00 %'));
    expect(screen.getByTestId('lang-progress')).toHaveAttribute('width', '0');
  });

  it('should render correctly with percent display format', () => {
    const card = renderWakatimeCard(wakaTimeData.data, {
      value_format: 'percent',
    });
    expect(card).toMatchSnapshot();
  });
});

/** @returns One entry of a WakaTime list, its share given and its time whole minutes. */
const entry = (name: string, percent: number, minutes: number): WakaTimeDuration => ({
  name,
  percent,
  minutes: minutes % 60,
  hours: Math.floor(minutes / 60),
  text: `${String(Math.floor(minutes / 60))} hrs ${String(minutes % 60)} mins`,
  digital: '',
  total_seconds: minutes * 60,
});

describe('WakaTime breakdowns', () => {
  const editors: Array<WakaTimeDuration> = [
    entry('VS Code', 40, 400),
    entry('Neovim', 25, 250),
    entry('Zed', 15, 150),
    entry('Xcode', 10, 100),
    entry('Vim', 6, 60),
    entry('Emacs', 4, 40),
  ];
  const data: WakaTimeData = { ...wakaTimeData.data, editors };
  const ranks = editors.map((_, index) => `.heat-fill-${String(index)}`);
  const compactEditors: Parameters<typeof renderWakatimeCard>[1] = {
    breakdown: ['editors'],
    layout: 'compact',
  };
  /** 'Code Reviewing:' overruns the bar column, yet clears the hidden-bar one. */
  const longLabels: WakaTimeData = {
    ...data,
    categories: [entry('Code Reviewing', 60, 600), entry('Coding', 40, 400)],
  };
  /** 'Writing Documentation:' overruns the bar column by more than a default card's slack. */
  const longerLabels: WakaTimeData = {
    ...data,
    categories: [entry('Writing Documentation', 60, 600), entry('Coding', 40, 400)],
  };

  it('should split the time by the list breakdown names, under its own title', () => {
    const card = draw(renderWakatimeCard(data, { breakdown: ['editors'] }));

    expect(document.querySelector('.header')).toHaveTextContent(
      exactly('WakaTime Editors (last 7 days)'),
    );
    expect(screen.getByTestId('VS Code')).toHaveTextContent(exactly('VS Code:'));
    expect(screen.queryByTestId('TypeScript')).not.toBeInTheDocument();
    expect(card.querySelector('desc')).toHaveTextContent(/VS Code: 6 hrs 40 mins/u);
  });

  it.each([
    ['operating_systems', 'WakaTime Operating Systems (last 7 days)', 'Mac'],
    ['categories', 'WakaTime Categories (last 7 days)', 'Coding'],
  ] as const)('should draw %s under its own title', (breakdown, title, name) => {
    draw(renderWakatimeCard(wakaTimeData.data, { breakdown: [breakdown] }));

    expect(document.querySelector('.header')).toHaveTextContent(exactly(title));
    expect(screen.getByTestId(name)).toBeInTheDocument();
  });

  it('should leave the total alone when a list other than languages hides an entry called Other', () => {
    draw(renderWakatimeCard(data, { breakdown: ['editors'], hide_langs: ['other'] }));

    expect(screen.getByTestId('total')).toHaveTextContent(exactly('22 hrs 40 mins'));
  });

  it('should apply langs_count and hide_langs to the breakdown drawn', () => {
    draw(
      renderWakatimeCard(data, { breakdown: ['editors'], hide_langs: ['neovim'], langs_count: 2 }),
    );

    expect(screen.getByTestId('VS Code')).toBeInTheDocument();
    expect(screen.getByTestId('Zed')).toBeInTheDocument();
    expect(screen.queryByTestId('Neovim')).not.toBeInTheDocument();
    expect(screen.queryByTestId('Xcode')).not.toBeInTheDocument();
  });

  it("should paint a compact list with no colors of its own in the heat's stops, by rank", () => {
    draw(renderWakatimeCard(data, { ...compactEditors, theme: 'ember_dark' }));

    expect(
      screen.getAllByTestId('lang-progress').map((segment) => `.${segment.getAttribute('class')}`),
    ).toStrictEqual(ranks);
    const { heat } = getCardColors('ember_dark');
    expect(ranks.map((rank) => cssValue(rank, 'fill'))).toStrictEqual([...heat, ...heat]);
    // the stops repeat past the third, so the repeats fade to stay apart from the first
    expect(ranks.map((rank) => cssValue(rank, 'fill-opacity'))).toStrictEqual([
      '1',
      '1',
      '1',
      '0.35',
      '0.35',
      '0.35',
    ]);
  });

  it('should tell the ranks apart on a theme whose heat is one color', () => {
    draw(renderWakatimeCard(data, { ...compactEditors, theme: 'nord' }));

    const paints = ranks.map(
      (rank) => `${cssValue(rank, 'fill') ?? ''} ${cssValue(rank, 'fill-opacity') ?? ''}`,
    );
    expect(new Set(paints).size).toBe(editors.length);
  });

  it('should reset in the dark block a fade the light theme alone needs', () => {
    draw(renderWakatimeCard(data, { ...compactEditors, theme: 'classic,ember_dark' }));

    // classic fades its one color by rank, ember_dark's three stops need no fade yet
    expect(cssValue('.heat-fill-1', 'fill-opacity')).not.toBe('1');
    expect(cssValue('.heat-fill-1', 'fill-opacity', 'dark')).toBe('1');
  });

  it('should keep the light paint on each segment and dot, for a renderer without CSS', () => {
    draw(renderWakatimeCard(data, { ...compactEditors, theme: 'ember_dark' }));

    const [stop] = getCardColors('ember_dark').heat;
    expect(screen.getAllByTestId('lang-progress')[0]).toHaveAttribute('fill', stop);
    expect(document.querySelector('circle.heat-fill-0')).toHaveAttribute('fill', stop);
  });

  it('should keep the total and title over a breakdown asked for with nothing in it, and say so', () => {
    const card = draw(renderWakatimeCard({ ...data, editors: [] }, { breakdown: ['editors'] }));

    expect(card.querySelector('title')).toHaveTextContent(/^WakaTime Editors/u);
    expect(screen.getByTestId('total')).toBeInTheDocument();
    expect(screen.getByText(exactly('Nothing to show for this range'))).toBeInTheDocument();
    expect(card.querySelector('desc')).toHaveTextContent(/Nothing to show for this range$/u);
  });

  it("should widen a narrow card to keep a long label's bar visible", () => {
    const card = draw(
      renderWakatimeCard(longerLabels, { breakdown: ['categories'], card_width: 250 }),
    );

    for (const bar of screen.getAllByTestId('progress-background')) {
      expect(Number(bar.getAttribute('width'))).toBeGreaterThan(0);
    }
    expect(Number(card.getAttribute('width'))).toBeGreaterThan(250);
  });

  it('should measure a long label against the values, not the bars, when the bars are hidden', () => {
    draw(renderWakatimeCard(longLabels, { breakdown: ['categories'], hide_progress: true }));

    expect(screen.getAllByText(exactly('10 hrs 0 mins'))[0]).toHaveAttribute('x', '170');
  });

  it('should take the next width step when a default card is too narrow for a label', () => {
    const name = 'JetBrains IntelliJ IDEA Ultimate Edition (EAP)';
    const card = draw(
      renderWakatimeCard(
        { ...data, editors: [entry(name, 60, 600), entry('Vim', 40, 400)] },
        { breakdown: ['editors'] },
      ),
    );

    expect(card).toHaveAttribute('width', String(CARD_STYLE.width.broad));
  });

  it('should widen a card whose values would run off it when the bars are hidden', () => {
    const languages = [entry('Protocol Buffer Text Format', 60, 600), entry('Go', 40, 400)];
    const card = draw(
      renderWakatimeCard({ ...data, languages }, { hide_progress: true, card_width: 250 }),
    );

    const value = screen.getByText(exactly('10 hrs 0 mins'));
    expect(xOf(value) + measureText('10 hrs 0 mins', CARD_STYLE.fontSize.body)).toBeLessThanOrEqual(
      Number(card.getAttribute('width')) - CARD_STYLE.padding.x,
    );
  });

  it('should start the values past a label too long for their column when the bars are hidden', () => {
    const languages = [entry('Protocol Buffer Text Format', 60, 600), entry('Go', 40, 400)];
    draw(renderWakatimeCard({ ...data, languages }, { hide_progress: true }));

    const labelEnd =
      xOf(screen.getByTestId('Protocol Buffer Text Format')) +
      measureText('Protocol Buffer Text Format:', CARD_STYLE.fontSize.body) *
        CARD_STYLE.semiboldInk;
    expect(xOf(screen.getByText(exactly('10 hrs 0 mins')))).toBeGreaterThan(labelEnd);
  });

  it('should draw no rank colors for languages, which keep their own', () => {
    draw(renderWakatimeCard(wakaTimeData.data, { layout: 'compact' }));

    expect(cssValue('.heat-fill-0', 'fill')).toBeUndefined();
  });

  it('should move the bars right of a label too long for their column, keeping the card width', () => {
    const card = draw(renderWakatimeCard(longLabels, { breakdown: ['categories'] }));

    const labelEnd =
      xOf(screen.getByTestId('Code Reviewing')) +
      measureText('Code Reviewing:', CARD_STYLE.fontSize.body) * CARD_STYLE.semiboldInk;
    for (const track of screen.getAllByTestId('progress-background')) {
      expect(xOf(track)).toBeGreaterThan(labelEnd);
    }
    expect(card).toHaveAttribute('width', '500');
  });

  it('should keep the bars at their usual column when every label fits it', () => {
    draw(renderWakatimeCard(data, { breakdown: ['editors'] }));

    expect(screen.getAllByTestId('progress-background')[0]?.parentElement).toHaveAttribute(
      'x',
      '110',
    );
  });

  describe('several at once', () => {
    it('should draw each breakdown as a labelled section, in the order asked, under the general title', () => {
      const card = draw(renderWakatimeCard(data, { breakdown: ['editors', 'languages'] }));

      expect(document.querySelector('.header')).toHaveTextContent(
        exactly('WakaTime Stats (last 7 days)'),
      );
      const labels = [...document.querySelectorAll('.section-label')];
      expect(labels.map((label) => label.textContent)).toStrictEqual(['Editors', 'Languages']);
      expect(screen.getByTestId('VS Code')).toBeInTheDocument();
      expect(screen.getByTestId('TypeScript')).toBeInTheDocument();
      expect(card.querySelector('desc')).toHaveTextContent(
        /Editors: VS Code: 6 hrs 40 mins, .*\. Languages: Other: 19 mins, /u,
      );
    });

    it('should draw one breakdown named twice once, without a label', () => {
      draw(renderWakatimeCard(data, { breakdown: ['editors', 'editors'] }));

      expect(document.querySelector('.section-label')).not.toBeInTheDocument();
      expect(screen.getAllByTestId('VS Code')).toHaveLength(1);
    });

    it('should draw the one section left as a breakdown alone, titled and unlabelled', () => {
      const card = draw(
        renderWakatimeCard(data, { breakdown: ['editors', 'categories'], hide_langs: ['coding'] }),
      );

      expect(screen.getAllByTestId('lang-progress')).toHaveLength(editors.length);
      expect(screen.queryByTestId('section-editors')).not.toBeInTheDocument();
      expect(screen.queryByTestId('section-categories')).not.toBeInTheDocument();
      expect(card.querySelector('title')).toHaveTextContent(/^WakaTime Editors/u);
    });

    it('should keep the general title when every section asked for is empty', () => {
      const card = draw(
        renderWakatimeCard(
          { ...data, editors: [], categories: [] },
          { breakdown: ['editors', 'categories'] },
        ),
      );

      expect(card.querySelector('title')).toHaveTextContent(/^WakaTime Stats/u);
    });

    it('should total without Other once Other is hidden and languages are among the sections', () => {
      draw(
        renderWakatimeCard(data, { breakdown: ['editors', 'languages'], hide_langs: ['other'] }),
      );

      expect(screen.getByTestId('total')).toHaveTextContent(exactly('22 hrs 21 mins'));
    });

    it('should cut each section to langs_count on its own', () => {
      draw(renderWakatimeCard(data, { breakdown: ['editors', 'languages'], langs_count: 2 }));

      expect(screen.getByTestId('Neovim')).toBeInTheDocument();
      expect(screen.queryByTestId('Zed')).not.toBeInTheDocument();
      expect(screen.getByTestId('TypeScript')).toBeInTheDocument();
      expect(screen.queryByTestId('YAML')).not.toBeInTheDocument();
    });

    it('should stagger the rows in down the whole card, not afresh in each section', () => {
      draw(renderWakatimeCard(data, { breakdown: ['editors', 'languages'] }));

      const delays = [...document.querySelectorAll<HTMLElement>('.stagger')].map((row) =>
        Number.parseInt(row.style.animationDelay, 10),
      );
      expect(delays.length).toBeGreaterThan(editors.length);
      expect(delays).toStrictEqual(delays.toSorted((a, b) => a - b));
      expect(new Set(delays).size).toBe(delays.length);
    });

    it('should line every section up on the widest label of any', () => {
      const categories = [entry('Code Reviewing', 100, 600)];
      draw(renderWakatimeCard({ ...data, categories }, { breakdown: ['editors', 'categories'] }));

      const xs = screen.getAllByTestId('progress-background').map((track) => xOf(track));
      expect(new Set(xs).size).toBe(1);
      // past where a bar starts when every label fits its column
      expect(xs[0]).toBeGreaterThan(CARD_STYLE.padding.x + 110);
    });

    it.each(['normal', 'compact'] as const)(
      'should grow the %s card to hold every section, below the one before',
      (layout) => {
        const single = draw(renderWakatimeCard(data, { layout, breakdown: ['editors'] }));
        const singleHeight = Number(single.getAttribute('height'));
        const card = draw(
          renderWakatimeCard(data, { layout, breakdown: ['editors', 'languages'] }),
        );

        const [editorsY, languagesY] = ['section-editors', 'section-languages'].map((id) =>
          Number(screen.getByTestId(id).getAttribute('y')),
        );
        expect(languagesY).toBeGreaterThan(editorsY ?? Infinity);
        expect(Number(card.getAttribute('height'))).toBeGreaterThan(singleHeight);
      },
    );

    it('should draw each compact section on the one track, lower down, with its own colors', () => {
      draw(renderWakatimeCard(data, { layout: 'compact', breakdown: ['languages', 'editors'] }));

      const [track] = document.querySelectorAll('#rect-mask rect');
      expect(document.querySelectorAll('#rect-mask rect')).toHaveLength(1);
      const segments = screen.getAllByTestId('lang-progress');
      for (const segment of segments) {
        expect(segment).toHaveAttribute('y', track?.getAttribute('y'));
      }
      const [languages = [], editorSegments = []] = Object.values(
        Object.groupBy(
          segments,
          (segment) => segment.parentElement?.getAttribute('transform') ?? '',
        ),
      );
      // a language with no time recorded draws no segment
      expect(languages).toHaveLength(
        wakaTimeData.data.languages.filter(({ hours, minutes }) => hours || minutes).length,
      );
      expect(editorSegments).toHaveLength(editors.length);
      expect(translateOf(editorSegments[0]?.parentElement).y).toBeGreaterThan(
        translateOf(languages[0]?.parentElement).y,
      );
      expect(languages[0]).toHaveAttribute('fill', getLanguageColor('Other'));
      expect(editorSegments[0]).toHaveAttribute('class', 'heat-fill-0');
    });
  });
});
