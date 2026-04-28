// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: 'Heph UI',
      description: 'Enterprise-grade web component library built with Lit.js',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/heph-ui/heph' },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        {
          label: 'Design System',
          autogenerate: { directory: 'design-system' },
        },
        {
          label: 'Components',
          autogenerate: { directory: 'components' },
        },
      ],
    }),
  ],
});