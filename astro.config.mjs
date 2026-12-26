import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

const SITE_URL = 'https://woid3301.github.io';
const externalLinksNewTab = {
  name: 'external-links-new-tab',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', 'noopener');
      }
    },
  },
};

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinksNewTab],
    }),
  },
  integrations: [sitemap()],
});
