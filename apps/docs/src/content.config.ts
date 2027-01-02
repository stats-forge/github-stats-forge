import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import type { Loader } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { isExcludedWhenSelfHosted } from './constants.ts';
import { sourcesChangedAt } from './plugins/sources.ts';

const starlightLoader = docsLoader();

/** Starlight's loader, less the pages excluded when self-hosted. */
const loader: Loader = {
  ...starlightLoader,
  load: async (context) => {
    const at = sourcesChangedAt();
    await starlightLoader.load({
      ...context,
      // astro renders again only a page whose digest moved, which its own markdown alone decides
      generateDigest: (data) => `${context.generateDigest(data)}-${at}`,
      store: {
        ...context.store,
        // refused here rather than deleted after `load`, which dev's watcher would undo on an edit
        set: (entry) => !isExcludedWhenSelfHosted(entry.id) && context.store.set(entry),
      },
    });
  },
};

export const collections = {
  docs: defineCollection({ loader, schema: docsSchema() }),
};
